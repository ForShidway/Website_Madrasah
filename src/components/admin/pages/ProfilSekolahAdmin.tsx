// 'use client';

// import { useState, useRef } from 'react';
// import { School, Save } from 'lucide-react';

// interface FormData {
//   namaSekolah: string;
//   informasiSeputarSekolah: string;
//   visi: string;
//   misi: string;
// }

// const ProfileSekolahAdmin = () => {
//   const [formData, setFormData] = useState<FormData>({
//     namaSekolah: '',
//     informasiSeputarSekolah: '',
//     visi: '',
//     misi: ''
//   });

//   const informasiEditorRef = useRef<HTMLDivElement>(null);
//   const visiEditorRef = useRef<HTMLDivElement>(null);
//   const misiEditorRef = useRef<HTMLDivElement>(null);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const applyFormat = (command: string, value?: string, editorRef?: React.RefObject<HTMLDivElement>) => {
//     document.execCommand(command, false, value);
//     editorRef?.current?.focus();
//   };

//   const handleEditorChange = (editorRef: React.RefObject<HTMLDivElement>, fieldName: keyof FormData) => {
//     if (editorRef.current) {
//       setFormData(prev => ({
//         ...prev,
//         [fieldName]: editorRef.current!.innerHTML
//       }));
//     }
//   };

//   const handleSubmit = () => {
//     if (!formData.namaSekolah) {
//       alert('Nama Sekolah harus diisi!');
//       return;
//     }
//     console.log('Data Profile Sekolah:', formData);
//     alert('Profile sekolah berhasil disimpan!');
//   };

//   const EditorToolbar = ({ editorRef, fieldName }: { editorRef: React.RefObject<HTMLDivElement>, fieldName: keyof FormData }) => (
//     <div className="border border-gray-300 rounded-t-lg p-2 bg-gray-100 flex flex-wrap gap-2">
//       <button
//         type="button"
//         onClick={() => applyFormat('bold', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 font-bold text-sm transition-colors"
//         title="Bold"
//       >
//         B
//       </button>
//       <button
//         type="button"
//         onClick={() => applyFormat('italic', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 italic text-sm transition-colors"
//         title="Italic"
//       >
//         I
//       </button>
//       <button
//         type="button"
//         onClick={() => applyFormat('underline', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 underline text-sm transition-colors"
//         title="Underline"
//       >
//         U
//       </button>
//       <div className="w-px bg-gray-300 mx-1"></div>
//       <button
//         type="button"
//         onClick={() => applyFormat('justifyLeft', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm transition-colors"
//         title="Align Left"
//       >
//         ≡
//       </button>
//       <button
//         type="button"
//         onClick={() => applyFormat('justifyCenter', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm transition-colors"
//         title="Align Center"
//       >
//         ≣
//       </button>
//       <button
//         type="button"
//         onClick={() => applyFormat('justifyRight', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm transition-colors"
//         title="Align Right"
//       >
//         ⊟
//       </button>
//       <div className="w-px bg-gray-300 mx-1"></div>
//       <button
//         type="button"
//         onClick={() => applyFormat('insertUnorderedList', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm transition-colors"
//         title="Bullet List"
//       >
//         • List
//       </button>
//       <button
//         type="button"
//         onClick={() => applyFormat('insertOrderedList', undefined, editorRef)}
//         className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm transition-colors"
//         title="Numbered List"
//       >
//         1. List
//       </button>
//       <div className="w-px bg-gray-300 mx-1"></div>
//       <select
//         onChange={(e) => applyFormat('fontSize', e.target.value, editorRef)}
//         className="px-2 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-xs transition-colors"
//       >
//         <option value="3">Normal</option>
//         <option value="1">Kecil</option>
//         <option value="4">Sedang</option>
//         <option value="5">Besar</option>
//         <option value="6">Sangat Besar</option>
//       </select>
//     </div>
//   );

//   return (
//     <div className="w-full min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
//       <div className="max-w-4xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
//           <div className="bg-gradient-to-r from-green-500 to-green-600 px-8 py-6">
//             <div className="flex items-center space-x-3">
//               <div className="bg-white bg-opacity-20 p-3 rounded-lg">
//                 <School className="w-8 h-8 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-3xl font-bold text-white">Form Informasi Sekolah</h1>
//                 <p className="text-green-100 text-sm mt-1">Kelola profil sekolah Anda</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Form Card */}
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <form className="space-y-8">
            
//             {/* Nama Sekolah */}
//             <div className="space-y-2">
//               <label className="block text-lg font-semibold text-gray-800">
//                 Nama Sekolah
//               </label>
//               <input
//                 type="text"
//                 name="namaSekolah"
//                 value={formData.namaSekolah}
//                 onChange={handleInputChange}
//                 className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
//                 placeholder="Masukkan nama sekolah"
//               />
//             </div>

//             {/* Informasi Seputar Sekolah */}
//             <div className="space-y-2">
//               <label className="block text-lg font-semibold text-gray-800">
//                 Informasi Seputar Sekolah
//               </label>
//               <EditorToolbar editorRef={informasiEditorRef} fieldName="informasiSeputarSekolah" />
//               <div
//                 ref={informasiEditorRef}
//                 contentEditable
//                 onInput={() => handleEditorChange(informasiEditorRef, 'informasiSeputarSekolah')}
//                 className="w-full min-h-[180px] px-4 py-3 text-base border-2 border-t-0 border-gray-300 rounded-b-xl focus:outline-none focus:border-green-500 bg-white"
//                 suppressContentEditableWarning={true}
//                 data-placeholder="Tuliskan informasi umum tentang sekolah..."
//               />
//             </div>

//             {/* Visi */}
//             <div className="space-y-2">
//               <label className="block text-lg font-semibold text-gray-800">
//                 Visi
//               </label>
//               <EditorToolbar editorRef={visiEditorRef} fieldName="visi" />
//               <div
//                 ref={visiEditorRef}
//                 contentEditable
//                 onInput={() => handleEditorChange(visiEditorRef, 'visi')}
//                 className="w-full min-h-[180px] px-4 py-3 text-base border-2 border-t-0 border-gray-300 rounded-b-xl focus:outline-none focus:border-green-500 bg-white"
//                 suppressContentEditableWarning={true}
//                 data-placeholder="Tuliskan visi sekolah..."
//               />
//             </div>

//             {/* Misi */}
//             <div className="space-y-2">
//               <label className="block text-lg font-semibold text-gray-800">
//                 Misi
//               </label>
//               <EditorToolbar editorRef={misiEditorRef} fieldName="misi" />
//               <div
//                 ref={misiEditorRef}
//                 contentEditable
//                 onInput={() => handleEditorChange(misiEditorRef, 'misi')}
//                 className="w-full min-h-[180px] px-4 py-3 text-base border-2 border-t-0 border-gray-300 rounded-b-xl focus:outline-none focus:border-green-500 bg-white"
//                 suppressContentEditableWarning={true}
//                 data-placeholder="Tuliskan misi sekolah..."
//               />
//             </div>

//             {/* Button Submit */}
//             <div className="flex justify-end pt-6 border-t-2 border-gray-100">
//               <button
//                 type="button"
//                 onClick={handleSubmit}
//                 className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-800 font-bold px-8 py-3.5 rounded-xl flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
//               >
//                 <Save className="w-5 h-5" />
//                 <span>Simpan</span>
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       <style jsx>{`
//         [contenteditable][data-placeholder]:empty:before {
//           content: attr(data-placeholder);
//           color: #9CA3AF;
//           font-style: italic;
//         }
//         [contenteditable]:focus {
//           outline: none;
//         }
//         [contenteditable] {
//           overflow-y: auto;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ProfileSekolahAdmin;