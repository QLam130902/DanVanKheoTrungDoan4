import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import React, { useState } from 'react';
import { NodeViewWrapper } from '@tiptap/react';

// Component hiển thị ảnh có caption trong editor
const ImageCaptionComponent = ({ node, updateAttributes, selected }) => {
  const { src, alt, caption } = node.attrs;

  return (
    <NodeViewWrapper className="image-caption-wrapper my-6">
      <div className={`relative rounded-xl overflow-hidden border-2 transition-all ${selected ? 'border-red-700 shadow-lg' : 'border-gray-200'}`}>
        <img
          src={src}
          alt={alt || ''}
          className="w-full h-auto block"
        />
      </div>
      <div className="mt-2 text-center">
        <input
          type="text"
          value={caption || ''}
          placeholder="Nhập chú thích ảnh (để trống nếu không cần)..."
          onChange={(e) => updateAttributes({ caption: e.target.value })}
          className="w-full text-center text-sm italic text-gray-500 bg-gray-50 border border-dashed border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-red-400 focus:text-gray-700"
        />
      </div>
    </NodeViewWrapper>
  );
};

// Tiptap custom node: ImageWithCaption
export const ImageWithCaption = Node.create({
  name: 'imageWithCaption',
  group: 'block',
  atom: true,

  addAttributes() {
    return {
      src: { default: null },
      alt: { default: '' },
      caption: { default: '' },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'figure[data-type="image-with-caption"]',
        getAttrs: (dom) => ({
          src: dom.querySelector('img')?.getAttribute('src'),
          alt: dom.querySelector('img')?.getAttribute('alt'),
          caption: dom.querySelector('figcaption')?.textContent,
        }),
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const { src, alt, caption } = HTMLAttributes;
    const figureAttrs = mergeAttributes({ 'data-type': 'image-with-caption' });
    if (caption) {
      return ['figure', figureAttrs, ['img', { src, alt }], ['figcaption', {}, caption]];
    }
    return ['figure', figureAttrs, ['img', { src, alt }]];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ImageCaptionComponent);
  },
});
