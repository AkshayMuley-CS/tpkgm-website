'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './dashboard.module.css';
import { siteContent } from '@/lib/siteContent';

type Tab = 'hero' | 'images' | 'content';

const IMAGE_FIELDS = [
  { key: 'infrastructure.gallery.factoryExterior', label: 'Factory Exterior', preview: siteContent.infrastructure.gallery.factoryExterior, location: 'First image in the Infrastructure visual gallery.' },
  { key: 'infrastructure.gallery.machinery1', label: 'Machinery Image 1', preview: siteContent.infrastructure.gallery.machinery1, location: 'Second image in the Infrastructure visual gallery.' },
  { key: 'infrastructure.gallery.machinery2', label: 'Machinery Image 2', preview: siteContent.infrastructure.gallery.machinery2, location: 'Third image in the Infrastructure visual gallery.' },
  { key: 'infrastructure.gallery.storageArea', label: 'Storage Area', preview: siteContent.infrastructure.gallery.storageArea, location: 'Fourth image in the Infrastructure visual gallery.' },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('hero');
  
  // Static Image State
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [activeUploadKey, setActiveUploadKey] = useState<number | string>('');
  const [error, setError] = useState('');

  // Hero Slider State
  const [slides, setSlides] = useState<string[]>(siteContent.home.hero.slides);
  const [contentObj, setContentObj] = useState(JSON.stringify(siteContent, null, 2));

  useEffect(() => {
    const token = localStorage.getItem('admin_auth_token');
    if (!token) {
      router.push('/admin');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_auth_token');
    router.push('/admin');
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard! Please update the siteContent.ts file manually.');
  };

  // Reusable Cloudinary Upload logic
  const uploadToCloudinary = async (uploadFile: File): Promise<string> => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'YOUR_CLOUD_NAME';
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'YOUR_UPLOAD_PRESET';
    
    const formData = new FormData();
    formData.append('file', uploadFile);
    formData.append('upload_preset', uploadPreset);

    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'Upload failed');
    return data.secure_url;
  };

  // Static Image Upload
  const handleStaticUpload = async (e: React.FormEvent, itemKey: string) => {
    e.preventDefault();
    if (!file) return;
    try {
      setUploading(true);
      setError('');
      setUploadedUrl('');
      setActiveUploadKey(itemKey);
      
      const url = await uploadToCloudinary(file);
      setUploadedUrl(url);
      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Network error');
    } finally {
      setUploading(false);
    }
  };

  // Hero Slide Upload & Replacement
  const handleHeroSlideUpload = async (e: React.FormEvent, replaceIdx?: number) => {
    e.preventDefault();
    if (!file) return;
    try {
      setUploading(true);
      setError('');
      setActiveUploadKey(replaceIdx !== undefined ? replaceIdx : 'new_slide');
      
      const url = await uploadToCloudinary(file);
      
      const newSlides = [...slides];
      if (replaceIdx !== undefined) {
        newSlides[replaceIdx] = url;
      } else {
        newSlides.push(url);
      }
      setSlides(newSlides);
      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Network error');
    } finally {
      setUploading(false);
      setActiveUploadKey('');
    }
  };

  // Hero Slide Ordering
  const moveSlideUp = (idx: number) => {
    if (idx === 0) return;
    const newSlides = [...slides];
    [newSlides[idx - 1], newSlides[idx]] = [newSlides[idx], newSlides[idx - 1]];
    setSlides(newSlides);
  };

  const moveSlideDown = (idx: number) => {
    if (idx === slides.length - 1) return;
    const newSlides = [...slides];
    [newSlides[idx + 1], newSlides[idx]] = [newSlides[idx], newSlides[idx + 1]];
    setSlides(newSlides);
  };

  const removeSlide = (idx: number) => {
    setSlides(slides.filter((_, i) => i !== idx));
  };

  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>TPKGM Admin</h2>
        </div>
        <nav className={styles.sidebarNav}>
          <button 
            className={`${styles.navButton} ${activeTab === 'hero' ? styles.active : ''}`}
            onClick={() => setActiveTab('hero')}
          >
            Hero Slider
          </button>
          <button 
            className={`${styles.navButton} ${activeTab === 'images' ? styles.active : ''}`}
            onClick={() => setActiveTab('images')}
          >
            Static Images
          </button>
          <button 
            className={`${styles.navButton} ${activeTab === 'content' ? styles.active : ''}`}
            onClick={() => setActiveTab('content')}
          >
            Edit Content
          </button>
        </nav>
        <div className={styles.sidebarFooter}>
          <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
        </div>
      </aside>

      <main className={styles.mainContent}>
        <div className={styles.topbar}>
          <h1>
            {activeTab === 'hero' && 'Hero Slider Management'}
            {activeTab === 'images' && 'Static Image Management'}
            {activeTab === 'content' && 'Content Editor'}
          </h1>
        </div>

        <div className={styles.contentArea}>
          
          {/* HERO SLIDER TAB */}
          {activeTab === 'hero' && (
            <div className={styles.imageSection}>
              <p className={styles.instructions}>
                Manage the auto-rotating Hero Banner images. Changes here are kept in local state. Click "Generate Array JSON" at the bottom to get the updated code block for <code>siteContent.ts</code>.
              </p>

              <div className={styles.imageGrid}>
                {slides.map((slideUrl, idx) => (
                  <div key={idx} className={styles.imageCard}>
                    <div className={styles.imageCardHeader} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <h3>Slide {idx + 1}</h3>
                        <span className={styles.imageLocation}>Displayed in Home Hero Section</span>
                      </div>
                      <div className={styles.slideControls}>
                        <button onClick={() => moveSlideUp(idx)} disabled={idx === 0} title="Move Up">↑</button>
                        <button onClick={() => moveSlideDown(idx)} disabled={idx === slides.length - 1} title="Move Down">↓</button>
                        <button onClick={() => removeSlide(idx)} className={styles.dangerBtn} title="Remove">✕</button>
                      </div>
                    </div>
                    
                    <div className={styles.previewWrapper}>
                      <img src={slideUrl} alt={`Slide ${idx + 1}`} className={styles.imagePreview} />
                    </div>

                    <form onSubmit={(e) => handleHeroSlideUpload(e, idx)} className={styles.uploadForm}>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className={styles.fileInput}
                        required
                      />
                      <button type="submit" className={`btn-outline ${styles.uploadBtn}`} disabled={uploading}>
                        {uploading && activeUploadKey === idx ? 'Uploading...' : 'Replace Image'}
                      </button>
                    </form>
                  </div>
                ))}

                {/* ADD NEW SLIDE */}
                <div className={styles.imageCard} style={{ border: '2px dashed #d1d5db', backgroundColor: '#f9fafb' }}>
                  <div className={styles.imageCardHeader}>
                    <h3>Add New Slide</h3>
                    <span className={styles.imageLocation}>Will be added to the end of the rotation</span>
                  </div>
                  <form onSubmit={(e) => handleHeroSlideUpload(e)} className={styles.uploadForm}>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className={styles.fileInput}
                      required
                    />
                    <button type="submit" className={`btn-primary ${styles.uploadBtn}`} disabled={uploading}>
                      {uploading && activeUploadKey === 'new_slide' ? 'Uploading...' : 'Upload & Add'}
                    </button>
                  </form>
                </div>
              </div>

              <div className={styles.contentActions} style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e5e7eb' }}>
                <button 
                  className="btn-primary"
                  style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
                  onClick={() => handleCopyText(JSON.stringify(slides, null, 2))}
                >
                  Copy Updated Slides Array
                </button>
              </div>
            </div>
          )}

          {/* STATIC IMAGES TAB */}
          {activeTab === 'images' && (
            <div className={styles.imageSection}>
              <p className={styles.instructions}>
                Upload images to Cloudinary securely. Copy the generated URL and paste it into the <code>src/lib/siteContent.ts</code> file.
              </p>

              <div className={styles.imageGrid}>
                {IMAGE_FIELDS.map((item) => (
                  <div key={item.key} className={styles.imageCard}>
                    <div className={styles.imageCardHeader}>
                      <h3>{item.label}</h3>
                      <span className={styles.imageLocation}>{item.location}</span>
                    </div>
                    <div className={styles.previewWrapper}>
                      <img src={item.preview} alt={item.label} className={styles.imagePreview} />
                    </div>
                    <form onSubmit={(e) => handleStaticUpload(e, item.key)} className={styles.uploadForm}>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className={styles.fileInput}
                        required
                      />
                      <button type="submit" className={`btn-primary ${styles.uploadBtn}`} disabled={uploading}>
                        {uploading && activeUploadKey === item.key ? 'Uploading...' : 'Upload New'}
                      </button>
                    </form>

                    {error && activeUploadKey === item.key && (
                      <div className="text-error" style={{ marginTop: '1rem', fontSize: '0.875rem' }}>{error}</div>
                    )}
                    {uploadedUrl && activeUploadKey === item.key && (
                      <div className={styles.successBox}>
                        <h4>Upload Successful!</h4>
                        <div className={styles.urlBoxContainer}>
                          <input type="text" readOnly value={uploadedUrl} className={styles.urlInput} />
                          <button type="button" onClick={() => handleCopyText(uploadedUrl)} className={`btn-outline ${styles.copyBtn}`}>Copy URL</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CONTENT EDITING TAB */}
          {activeTab === 'content' && (
            <div className={styles.contentSection}>
              <div className={styles.contentHeader}>
                <h3>Site Configuration Object</h3>
                <p>Edit the JSON structure below and copy the finalized structure back into your <code>src/lib/siteContent.ts</code> file.</p>
              </div>
              <textarea 
                className={styles.jsonEditor}
                value={contentObj}
                onChange={(e) => setContentObj(e.target.value)}
              />
              <div className={styles.contentActions}>
                <button 
                  className="btn-primary"
                  onClick={() => handleCopyText(`export const siteContent = ${contentObj};`)}
                >
                  Copy Full Object for siteContent.ts
                </button>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
