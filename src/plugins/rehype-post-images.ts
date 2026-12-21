import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Element, Root, RootContent } from 'hast';
import type { MdxJsxAttribute, MdxJsxFlowElementHast, MdxJsxTextElementHast } from 'mdast-util-mdx-jsx';
import { imageSize } from 'image-size';

type HastNode = Root | RootContent;
type JsxImage = MdxJsxFlowElementHast | MdxJsxTextElementHast;
type RootTransformer = (tree: Root) => void;

interface Size {
  width: number;
  height: number;
}

interface PostImagesOptions {
  publicDir: string;
}

function isLocal(src: string): boolean {
  return src.startsWith('/') && !src.startsWith('//');
}

function measure(publicDir: string, src: string): Size {
  const path = decodeURIComponent(new URL(src, 'file:///').pathname);
  const { width, height } = imageSize(readFileSync(join(publicDir, path)));
  if (!width || !height) {
    throw new Error(`Cannot read the size of ${src}`);
  }
  return { width, height };
}

function enhanceElement(node: Element, publicDir: string): void {
  const { src, width, height } = node.properties;
  if (typeof src !== 'string') {
    throw new Error('A post image has no src');
  }
  node.properties.loading ??= 'lazy';
  node.properties.decoding ??= 'async';
  if (isLocal(src) && width === undefined && height === undefined) {
    const size = measure(publicDir, src);
    node.properties.width = size.width;
    node.properties.height = size.height;
  }
}

function jsxAttribute(name: string, value: string): MdxJsxAttribute {
  return { type: 'mdxJsxAttribute', name, value };
}

function enhanceJsx(node: JsxImage, publicDir: string): void {
  const named = node.attributes.filter((attribute): attribute is MdxJsxAttribute => attribute.type === 'mdxJsxAttribute');
  const has = (name: string): boolean => named.some((attribute) => attribute.name === name);
  const src = named.find((attribute) => attribute.name === 'src')?.value;
  if (typeof src !== 'string') {
    throw new Error('A post <img> needs a literal src');
  }
  const added: MdxJsxAttribute[] = [];
  if (!has('loading')) {
    added.push(jsxAttribute('loading', 'lazy'));
  }
  if (!has('decoding')) {
    added.push(jsxAttribute('decoding', 'async'));
  }
  if (isLocal(src) && !has('width') && !has('height')) {
    const size = measure(publicDir, src);
    added.push(jsxAttribute('width', String(size.width)), jsxAttribute('height', String(size.height)));
  }
  node.attributes = [...node.attributes, ...added];
}

function isJsxImage(node: HastNode): node is JsxImage {
  return (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && node.name === 'img';
}

function walk(node: HastNode, publicDir: string): void {
  if (node.type === 'element' && node.tagName === 'img') {
    enhanceElement(node, publicDir);
  } else if (isJsxImage(node)) {
    enhanceJsx(node, publicDir);
  }
  if ('children' in node) {
    for (const child of node.children) {
      walk(child, publicDir);
    }
  }
}

export function rehypePostImages({ publicDir }: PostImagesOptions): RootTransformer {
  return (tree: Root): void => walk(tree, publicDir);
}
