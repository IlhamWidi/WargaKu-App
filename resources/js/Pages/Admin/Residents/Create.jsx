import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { ArrowLeft, Save, Home, UserPlus, Upload, AlertCircle } from 'lucide-react';

export default function Create({ vacantHouses = [] }) {
    const today = new Date().toISOString().split('T')[0];

    const { data, setData, post, processing, errors } = useForm({
        full_name: '',
        phone: '',
        ktp_photo: null,
        resident_type: 'permanent',
        marital_status: 'married',
        is_active: true,
        notes: '',
        // House assignment
        house_option: 'existing', // 'existing' or 'new'
        house_id: '',
        house_number: '',
        block: 'A',
        house_type: 'permanent',
        start_date: today,
        // Account
        create_account: false,
        email: '',
        password: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/admin/residents', { forceFormData: true });
    }

    return (
        <AdminLayout title="Tambah Penghuni">
            <Head title="Tambah Penghuni" />

            <div className="max-w-3xl mx-auto space-y-4">
                <Link href="/admin/residents" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                    <ArrowLeft className="h-4 w-4" /> Kembali
                </Link>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* ── Section 1: Informasi Penghuni ── */}
                    <div className="card space-y-5">
                        <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                            <UserPlus className="h-5 w-5 text-royal-600" />
                            Informasi Penghuni
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap <span className="text-red-500">*</span></label>
                                <input type="text" value={data.full_name} onChange={e => setData('full_name', e.target.value)} className="input-field" placeholder="Masukkan nama lengkap" />
                                {errors.full_name && <p className="text-xs text-red-500 mt-1">{errors.full_name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">No. Telepon</label>
                                <input type="text" value={data.phone} onChange={e => setData('phone', e.target.value)} className="input-field" placeholder="08xxxxxxxxxx" />
                                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tipe Penghuni <span className="text-red-500">*</span></label>
                                <select value={data.resident_type} onChange={e => setData('resident_type', e.target.value)} className="input-field">
                                    <option value="permanent">Tetap</option>
                                    <option value="contract">Kontrak</option>
                                </select>
                                {errors.resident_type && <p className="text-xs text-red-500 mt-1">{errors.resident_type}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Status Pernikahan</label>
                                <select value={data.marital_status} onChange={e => setData('marital_status', e.target.value)} className="input-field">
                                    <option value="single">Belum Menikah</option>
                                    <option value="married">Menikah</option>
                                    <option value="divorced">Cerai</option>
                                    <option value="widowed">Janda/Duda</option>
                                </select>
                            </div>

                            {/* Foto KTP - WAJIB */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Foto KTP <span className="text-red-500">*</span>
                                </label>
                                <div className={`relative border-2 border-dashed rounded-xl p-4 text-center transition ${data.ktp_photo ? 'border-green-300 bg-green-50' : errors.ktp_photo ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-royal-300 bg-slate-50'}`}>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={e => setData('ktp_photo', e.target.files[0])}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    <Upload className={`h-6 w-6 mx-auto mb-1 ${data.ktp_photo ? 'text-green-500' : 'text-slate-400'}`} />
                                    {data.ktp_photo ? (
                                        <p className="text-sm text-green-700 font-medium">{data.ktp_photo.name}</p>
                                    ) : (
                                        <p className="text-sm text-slate-500">Klik untuk upload foto KTP</p>
                                    )}
                                    <p className="text-xs text-slate-400 mt-0.5">Maks. 2MB (JPG, PNG)</p>
                                </div>
                                {errors.ktp_photo && (
                                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="h-3 w-3" /> {errors.ktp_photo}
                                    </p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Catatan</label>
                                <textarea value={data.notes} onChange={e => setData('notes', e.target.value)} rows={3} className="input-field" placeholder="Catatan tambahan..." />
                            </div>

                            <div className="md:col-span-2 flex items-center gap-2">
                                <input type="checkbox" id="is_active" checked={data.is_active} onChange={e => setData('is_active', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-royal-600 focus:ring-royal-500" />
                                <label htmlFor="is_active" className="text-sm text-slate-700">Penghuni aktif</label>
                            </div>
                        </div>
                    </div>

                    {/* ── Section 2: Penempatan Rumah ── */}
                    <div className="card space-y-5">
                        <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                            <Home className="h-5 w-5 text-royal-600" />
                            Penempatan Rumah
                        </h3>

                        {/* Option Selector */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setData('house_option', 'existing')}
                                className={`p-4 rounded-xl border-2 text-left transition ${data.house_option === 'existing' ? 'border-royal-500 bg-royal-50 ring-1 ring-royal-200' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${data.house_option === 'existing' ? 'border-royal-500' : 'border-slate-300'}`}>
                                        {data.house_option === 'existing' && <div className="w-2 h-2 rounded-full bg-royal-500" />}
                                    </div>
                                    <span className="font-medium text-sm text-slate-800">Pilih Rumah Kosong</span>
                                </div>
                                <p className="text-xs text-slate-500 ml-6">Assign ke rumah yang sudah terdaftar</p>
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('house_option', 'new')}
                                className={`p-4 rounded-xl border-2 text-left transition ${data.house_option === 'new' ? 'border-royal-500 bg-royal-50 ring-1 ring-royal-200' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${data.house_option === 'new' ? 'border-royal-500' : 'border-slate-300'}`}>
                                        {data.house_option === 'new' && <div className="w-2 h-2 rounded-full bg-royal-500" />}
                                    </div>
                                    <span className="font-medium text-sm text-slate-800">Buat Rumah Baru</span>
                                </div>
                                <p className="text-xs text-slate-500 ml-6">Daftarkan rumah baru sekaligus</p>
                            </button>
                        </div>
                        {errors.house_option && <p className="text-xs text-red-500">{errors.house_option}</p>}

                        {/* Existing House Selector */}
                        {data.house_option === 'existing' && (
                            <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Rumah <span className="text-red-500">*</span></label>
                                    {vacantHouses.length > 0 ? (
                                        <select value={data.house_id} onChange={e => setData('house_id', e.target.value)} className="input-field">
                                            <option value="">-- Pilih rumah kosong --</option>
                                            {vacantHouses.map(h => (
                                                <option key={h.id} value={h.id}>
                                                    Blok {h.block}-{h.house_number} ({h.house_type === 'permanent' ? 'Tetap' : h.house_type === 'contract' ? 'Kontrak' : 'Fleksibel'})
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                            <p className="text-sm text-amber-700">Tidak ada rumah kosong tersedia. Silakan pilih opsi <strong>"Buat Rumah Baru"</strong>.</p>
                                        </div>
                                    )}
                                    {errors.house_id && <p className="text-xs text-red-500 mt-1">{errors.house_id}</p>}
                                </div>
                            </div>
                        )}

                        {/* New House Form */}
                        {data.house_option === 'new' && (
                            <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Rumah <span className="text-red-500">*</span></label>
                                        <input type="text" value={data.house_number} onChange={e => setData('house_number', e.target.value)} className="input-field" placeholder="01" />
                                        {errors.house_number && <p className="text-xs text-red-500 mt-1">{errors.house_number}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Blok <span className="text-red-500">*</span></label>
                                        <select value={data.block} onChange={e => setData('block', e.target.value)} className="input-field">
                                            <option value="A">Blok A</option>
                                            <option value="B">Blok B</option>
                                        </select>
                                        {errors.block && <p className="text-xs text-red-500 mt-1">{errors.block}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Tipe Rumah <span className="text-red-500">*</span></label>
                                        <select value={data.house_type} onChange={e => setData('house_type', e.target.value)} className="input-field">
                                            <option value="permanent">Tetap</option>
                                            <option value="contract">Kontrak</option>
                                            <option value="flexible">Fleksibel</option>
                                        </select>
                                        {errors.house_type && <p className="text-xs text-red-500 mt-1">{errors.house_type}</p>}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Start Date */}
                        <div className="max-w-xs">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Mulai Menempati <span className="text-red-500">*</span></label>
                            <input type="date" value={data.start_date} onChange={e => setData('start_date', e.target.value)} className="input-field" />
                            {errors.start_date && <p className="text-xs text-red-500 mt-1">{errors.start_date}</p>}
                        </div>
                    </div>

                    {/* ── Section 3: Akun Login ── */}
                    <div className="card space-y-5">
                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="create_account" checked={data.create_account} onChange={e => setData('create_account', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-royal-600 focus:ring-royal-500" />
                            <label htmlFor="create_account" className="text-sm font-medium text-slate-700">
                                Buatkan Akun Login untuk Penghuni
                            </label>
                        </div>
                        {data.create_account && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-royal-50/50 rounded-xl">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Email <span className="text-red-500">*</span></label>
                                    <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className="input-field" placeholder="email@contoh.com" />
                                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Password <span className="text-red-500">*</span></label>
                                    <input type="password" value={data.password} onChange={e => setData('password', e.target.value)} className="input-field" placeholder="Min. 8 karakter" />
                                    {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ── Submit ── */}
                    <div className="flex justify-end gap-3">
                        <Link href="/admin/residents" className="btn-secondary">Batal</Link>
                        <button type="submit" disabled={processing} className="btn-primary flex items-center gap-2">
                            <Save className="h-4 w-4" />
                            {processing ? 'Menyimpan...' : 'Simpan Penghuni'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
