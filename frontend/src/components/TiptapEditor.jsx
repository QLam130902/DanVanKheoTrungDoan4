import React, { useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import { ImageWithCaption } from '../extensions/ImageWithCaption';
import MediaService from '../services/media.service';
import './TiptapEditor.css';

// Toolbar Button component
const ToolbarButton = ({ onClick, active, disabled, title, children }) => (
  <button
    type="button"
    onMouseDown={(e) => { e.preventDefault(); onClick(); }}
    disabled={disabled}
    title={title}
    className={`px-2.5 py-1.5 rounded-lg text-sm font-bold transition-all select-none
      ${active
        ? 'bg-red-700 text-white shadow-sm'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
  >
    {children}
  </button>
);

const Divider = () => <div className="w-px h-6 bg-gray-200 mx-1 self-center" />;

const TiptapEditor = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Underline,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Bắt đầu viết nội dung bài báo...' }),
      ImageWithCaption,
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'tiptap-content prose prose-lg max-w-none min-h-[350px] p-6 focus:outline-none',
      },
    },
  });

  // Upload ảnh lên Cloudinary rồi chèn vào editor
  const handleImageUpload = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;

    // Hiển thị placeholder tạm thời
    const loadingId = `loading-${Date.now()}`;
    
    try {
      const response = await MediaService.uploadImage(file);
      const url = response.data.url;
      
      editor.chain().focus().insertContent({
        type: 'imageWithCaption',
        attrs: { src: url, alt: file.name, caption: '' },
      }).run();
    } catch (err) {
      alert('Lỗi khi tải ảnh lên: ' + (err.message || 'Không xác định'));
    }
    
    // Reset input để có thể upload cùng file lại
    e.target.value = '';
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="tiptap-editor-wrapper rounded-xl border-2 border-gray-100 overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="tiptap-toolbar flex flex-wrap items-center gap-1 p-3 border-b-2 border-gray-100 bg-gray-50 sticky top-0 z-10">
        {/* Tiêu đề */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          active={editor.isActive('heading', { level: 1 })}
          title="Tiêu đề 1"
        >H1</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive('heading', { level: 2 })}
          title="Tiêu đề 2"
        >H2</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          active={editor.isActive('heading', { level: 3 })}
          title="Tiêu đề 3"
        >H3</ToolbarButton>

        <Divider />

        {/* Định dạng chữ */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive('bold')}
          title="In đậm"
        ><strong>B</strong></ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive('italic')}
          title="In nghiêng"
        ><em>I</em></ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive('underline')}
          title="Gạch chân"
        ><u>U</u></ToolbarButton>

        <Divider />

        {/* Căn lề */}
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          active={editor.isActive({ textAlign: 'left' })}
          title="Căn trái"
        >⬅</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          active={editor.isActive({ textAlign: 'center' })}
          title="Căn giữa"
        >↔</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          active={editor.isActive({ textAlign: 'right' })}
          title="Căn phải"
        >➡</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          active={editor.isActive({ textAlign: 'justify' })}
          title="Căn đều 2 bên"
        >☰</ToolbarButton>

        <Divider />

        {/* Danh sách */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive('bulletList')}
          title="Danh sách dấu đầu dòng"
        >• List</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive('orderedList')}
          title="Danh sách đánh số"
        >1. List</ToolbarButton>

        <Divider />

        {/* Upload ảnh */}
        <label
          className="px-2.5 py-1.5 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-100 hover:text-gray-900 cursor-pointer transition-all flex items-center gap-1.5"
          title="Chèn ảnh (tự động tải lên Cloudinary)"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
          Chèn ảnh
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>

        <Divider />

        {/* Undo / Redo */}
        <ToolbarButton
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Hoàn tác"
        >↩</ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Làm lại"
        >↪</ToolbarButton>
      </div>

      {/* Editor Content */}
      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapEditor;
