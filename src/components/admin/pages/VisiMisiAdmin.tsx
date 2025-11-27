// src/components/admin/pages/VisiMisiAdmin.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { Save, Loader2, AlertTriangle, Target, List } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface VisiMisiData {
  visi: string;
  misi: string;
}

const VisiMisiAdmin = () => {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [formData, setFormData] = useState<VisiMisiData>({
    visi: '',
    misi: '',
  });

  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);

  const visiEditorRef = useRef<HTMLDivElement>(null);
  const misiEditorRef = useRef<HTMLDivElement>(null);

  // Load data saat component mount
  useEffect(() => {
    if (status === 'loading') return;

    if (session?.user?.role === 'ADMIN') {
      fetchVisiMisi();
    }
  }, [session, status]);

  const fetchVisiMisi = async () => {
    try {
      setFetchingData(true);
      const response = await fetch('/api/visi-misi', {
        cache: 'no-store',
      });

      const result = await response.json();

      if (result.success && result.data) {
        setFormData({
          visi: result.data.visi || '',
          misi: result.data.misi || '',
        });

        // Set content editor
        if (visiEditorRef.current) {
          visiEditorRef.current.innerHTML = result.data.visi || '';
        }
        if (misiEditorRef.current) {
          misiEditorRef.current.innerHTML = result.data.misi || '';
        }
      }
    } catch (error) {
      console.error('Error fetching visi misi:', error);
      alert('Gagal mengambil data visi misi');
    } finally {
      setFetchingData(false);
    }
  };

  const applyFormat = (command: string, editorType: 'visi' | 'misi', value?: string) => {
    // Focus editor terlebih dahulu
    const editor = editorType === 'visi' ? visiEditorRef.current : misiEditorRef.current;
    if (editor) {
      editor.focus();
      
      // Pastikan ada selection atau buat selection baru
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) {
        const range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false); // Collapse ke akhir
        selection?.removeAllRanges();
        selection?.addRange(range);
      }

      // Execute command
      document.execCommand(command, false, value);
      
      // Update state
      if (editorType === 'visi') {
        handleVisiInput();
      } else {
        handleMisiInput();
      }
    }
  };

  const handleVisiInput = () => {
    if (visiEditorRef.current) {
      setFormData((prev) => ({ ...prev, visi: visiEditorRef.current!.innerHTML }));
    }
  };

  const handleMisiInput = () => {
    if (misiEditorRef.current) {
      setFormData((prev) => ({ ...prev, misi: misiEditorRef.current!.innerHTML }));
    }
  };

  const handleSubmit = async () => {
    if (!session?.user || session.user.role !== 'ADMIN') {
      alert('Akses Ditolak. Anda bukan Admin.');
      return;
    }

    if (!formData.visi.trim() || !formData.misi.trim()) {
      alert('Visi dan misi harus diisi!');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/visi-misi', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        alert('Visi dan misi berhasil diperbarui!');
      } else {
        alert('Gagal memperbarui: ' + (result.message || 'Terjadi kesalahan server.'));
      }
    } catch (error) {
      console.error('Error saving visi misi:', error);
      alert('Terjadi kesalahan saat menyimpan');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="w-full flex items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 animate-spin text-green-600" />
        <p className="text-gray-600 ml-4">Memeriksa status login...</p>
      </div>
    );
  }

  if (!session?.user || session.user.role !== 'ADMIN') {
    return (
      <div className="w-full flex flex-col items-center justify-center min-h-screen text-center p-8">
        <AlertTriangle className="w-16 h-16 text-red-500" />
        <h1 className="text-3xl font-bold text-gray-800 mt-4">Akses Ditolak</h1>
        <p className="text-gray-600 mt-2">Halaman ini hanya dapat diakses oleh Admin.</p>
        <button
          onClick={() => router.push('/login')}
          className="mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
        >
          Pergi ke Halaman Login
        </button>
      </div>
    );
  }

  if (fetchingData) {
    return (
      <div className="w-full flex items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 animate-spin text-green-600" />
        <p className="text-gray-600 ml-4">Memuat data visi misi...</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
          <Target className="w-8 h-8 text-green-600" />
          <span>Kelola Visi & Misi</span>
        </h1>
        <p className="text-gray-600 mt-1">Atur visi dan misi sekolah</p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
        {/* Visi */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 flex items-center space-x-2">
            <Target className="w-5 h-5 text-green-600" />
            <span>
              Visi <span className="text-red-500">*</span>
            </span>
          </label>

          {/* Toolbar Visi */}
          <div className="border-2 border-gray-300 rounded-t-lg p-2 bg-gray-50 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyFormat('bold', 'visi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 font-bold"
              title="Bold"
            >
              B
            </button>
            <button
              type="button"
              onClick={() => applyFormat('italic', 'visi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 italic"
              title="Italic"
            >
              I
            </button>
            <button
              type="button"
              onClick={() => applyFormat('underline', 'visi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 underline"
              title="Underline"
            >
              U
            </button>
          </div>

          {/* Editor Area Visi */}
          <div
            ref={visiEditorRef}
            contentEditable
            onInput={handleVisiInput}
            className="w-full min-h-[200px] px-4 py-3 border-2 border-t-0 border-gray-300 rounded-b-lg focus:outline-none focus:border-green-500 text-left"
            suppressContentEditableWarning={true}
            style={{ direction: 'ltr', unicodeBidi: 'plaintext' }}
          />
        </div>

        {/* Misi */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 flex items-center space-x-2">
            <List className="w-5 h-5 text-green-600" />
            <span>
              Misi <span className="text-red-500">*</span>
            </span>
          </label>

          {/* Toolbar Misi */}
          <div className="border-2 border-gray-300 rounded-t-lg p-2 bg-gray-50 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyFormat('bold', 'misi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 font-bold"
              title="Bold"
            >
              B
            </button>
            <button
              type="button"
              onClick={() => applyFormat('italic', 'misi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 italic"
              title="Italic"
            >
              I
            </button>
            <button
              type="button"
              onClick={() => applyFormat('underline', 'misi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 underline"
              title="Underline"
            >
              U
            </button>
            <div className="w-px bg-gray-300"></div>
            <button
              type="button"
              onClick={() => applyFormat('insertUnorderedList', 'misi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
              title="Bullet List"
            >
              • List
            </button>
            <button
              type="button"
              onClick={() => applyFormat('insertOrderedList', 'misi')}
              className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100"
              title="Numbered List"
            >
              1. List
            </button>
          </div>

          {/* Editor Area Misi */}
          <div
            ref={misiEditorRef}
            contentEditable
            onInput={handleMisiInput}
            className="w-full min-h-[300px] px-4 py-3 border-2 border-t-0 border-gray-300 rounded-b-lg focus:outline-none focus:border-green-500 text-left"
            suppressContentEditableWarning={true}
            style={{ direction: 'ltr', unicodeBidi: 'plaintext' }}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-6 border-t">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg flex items-center space-x-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Simpan Perubahan</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Global Styles untuk List */}
      <style jsx global>{`
        [contenteditable] ul,
        [contenteditable] ol {
          margin-left: 2rem;
          margin-bottom: 1rem;
        }
        
        [contenteditable] ul li {
          list-style-type: disc;
          margin-bottom: 0.5rem;
        }
        
        [contenteditable] ol li {
          list-style-type: decimal;
          margin-bottom: 0.5rem;
        }
        
        [contenteditable] li {
          padding-left: 0.5rem;
        }
      `}</style>
    </div>
  );
};

export default VisiMisiAdmin;