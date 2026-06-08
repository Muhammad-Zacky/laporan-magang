import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Edit({ weeklyReport }) {
    const [uploadingActivityId, setUploadingActivityId] = useState(null);

    const { data, setData, put, processing, errors } = useForm({
        activities: weeklyReport.daily_activities.map((activity) => ({
            id: activity.id,
            tanggal: activity.tanggal,
            hari: activity.hari,
            jenis_hari: activity.jenis_hari,
            nama_libur: activity.nama_libur,
            kegiatan: activity.kegiatan || '',
            langkah_kerja: activity.langkah_kerja || '',
            hasil: activity.hasil || '',
            photos: activity.photos || [],
        })),
    });

    const formatTanggal = (tanggal) => {
        if (!tanggal) return '-';

        return new Date(tanggal).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    const updateActivity = (index, field, value) => {
        const updatedActivities = [...data.activities];
        updatedActivities[index][field] = value;
        setData('activities', updatedActivities);
    };

    const simpanLaporan = () => {
        put(route('weekly-reports.update', weeklyReport.id), {
            preserveScroll: true,
            onSuccess: () => {
                alert('Laporan berhasil disimpan.');
            },
            onError: () => {
                alert('Gagal menyimpan laporan. Periksa kembali data yang diisi.');
            },
        });
    };

    const uploadPhoto = (event, activityId) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        setUploadingActivityId(activityId);

        router.post(route('daily-activities.upload-photo', activityId), formData, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
            },
            onError: () => {
                alert('Upload foto gagal. Pastikan file berupa JPG, JPEG, PNG, atau WEBP dan ukuran tidak terlalu besar.');
            },
            onFinish: () => {
                setUploadingActivityId(null);
            },
        });
    };

    const deletePhoto = (photoId) => {
        if (confirm('Hapus foto dokumentasi ini?')) {
            router.delete(route('activity-photos.delete', photoId), {
                preserveScroll: true,
            });
        }
    };

    const getStatusLabel = (jenisHari) => {
        const statusMap = {
            masuk: 'Masuk',
            libur_nasional: 'Libur Nasional',
            cuti_bersama: 'Cuti Bersama',
            libur_instansi: 'Libur Instansi',
            izin: 'Izin',
            sakit: 'Sakit',
        };

        return statusMap[jenisHari] || 'Masuk';
    };

    const getStatusClass = (jenisHari) => {
        if (jenisHari === 'masuk') {
            return 'border-green-700 bg-green-50 text-green-800';
        }

        if (jenisHari === 'izin' || jenisHari === 'sakit') {
            return 'border-yellow-700 bg-yellow-50 text-yellow-800';
        }

        return 'border-[#8a4b24] bg-[#fff4e8] text-[#7c3f18]';
    };

    return (
        <>
            <Head title={`Minggu Ke-${weeklyReport.minggu_ke}`} />

            <div className="min-h-screen bg-[#f4eee7] text-[#2f261f]">
                <header className="border-b border-[#5a321d] bg-[#4a2414]">
                    <div className="mx-auto max-w-7xl px-4 py-7">
                        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d9b08c]">
                                    Edit Laporan Mingguan
                                </p>

                                <h1 className="mt-2 text-3xl font-bold text-white">
                                    Minggu Ke-{weeklyReport.minggu_ke}
                                </h1>

                                <p className="mt-2 text-sm text-[#f3dfcc]">
                                    {formatTanggal(weeklyReport.tanggal_mulai_minggu)} s/d{' '}
                                    {formatTanggal(weeklyReport.tanggal_selesai_minggu)}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <a
                                    href={route('weekly-reports.preview', weeklyReport.id)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-md border border-[#f0c59f] bg-[#fffaf5] px-4 py-2 text-sm font-bold text-[#5b351f] transition hover:bg-[#ead7c3]"
                                >
                                    Preview PDF
                                </a>

                                <a
                                    href={route('weekly-reports.download-pdf', weeklyReport.id)}
                                    className="rounded-md border border-[#f0c59f] bg-[#c26a28] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#a9551f]"
                                >
                                    Download PDF
                                </a>

                                <Link
                                    href={route('weekly-reports.index')}
                                    className="rounded-md border border-[#f0c59f] bg-[#5b351f] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#3f2415]"
                                >
                                    Kembali
                                </Link>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-4 py-8">
                    {Object.keys(errors).length > 0 && (
                        <div className="mb-6 rounded-md border border-red-700 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                            Ada data yang belum valid. Periksa kembali input laporan sebelum disimpan.
                        </div>
                    )}

                    <section className="mb-6 rounded-md border border-[#d8c6b3] bg-[#fffaf5] shadow-sm">
                        <div className="border-b border-[#d8c6b3] bg-[#ead7c3] px-5 py-4">
                            <h2 className="text-lg font-bold text-[#3f2415]">
                                Panduan Pengisian
                            </h2>
                        </div>

                        <div className="grid gap-0 md:grid-cols-3">
                            <div className="border-b border-[#e4d2bf] px-5 py-4 md:border-b-0 md:border-r">
                                <p className="text-sm font-bold text-[#3f2415]">
                                    Kegiatan
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-[#6f4a31]">
                                    Isi nama aktivitas utama yang dilakukan pada hari tersebut.
                                </p>
                            </div>

                            <div className="border-b border-[#e4d2bf] px-5 py-4 md:border-b-0 md:border-r">
                                <p className="text-sm font-bold text-[#3f2415]">
                                    Langkah Kerja
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-[#6f4a31]">
                                    Tulis langkah pekerjaan secara berurutan agar mudah dibaca.
                                </p>
                            </div>

                            <div className="px-5 py-4">
                                <p className="text-sm font-bold text-[#3f2415]">
                                    Hasil
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-[#6f4a31]">
                                    Jelaskan output atau hasil kegiatan yang sudah dilakukan.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] shadow-sm">
                        <div className="border-b border-[#d8c6b3] bg-[#ead7c3] px-5 py-4">
                            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                                <div>
                                    <h2 className="text-lg font-bold text-[#3f2415]">
                                        Form Kegiatan Harian
                                    </h2>
                                    <p className="mt-1 text-sm text-[#6f4a31]">
                                        Lengkapi kegiatan dari Senin sampai Jumat sesuai jadwal magang.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={simpanLaporan}
                                    disabled={processing}
                                    className="rounded-md border border-[#7c3f18] bg-[#c26a28] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#a9551f] disabled:opacity-60"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Laporan'}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6 p-5">
                            {data.activities.map((activity, index) => (
                                <div
                                    key={activity.id}
                                    className="overflow-hidden rounded-md border border-[#d8c6b3] bg-white"
                                >
                                    <div className="border-b border-[#d8c6b3] bg-[#fff4e8] px-5 py-4">
                                        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                                            <div>
                                                <h3 className="text-base font-bold text-[#3f2415]">
                                                    {activity.hari}, {formatTanggal(activity.tanggal)}
                                                </h3>

                                                {activity.nama_libur && (
                                                    <p className="mt-1 text-sm font-semibold text-[#a9551f]">
                                                        {activity.nama_libur}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                                <span
                                                    className={`rounded-md border px-3 py-1 text-xs font-bold uppercase tracking-wide ${getStatusClass(activity.jenis_hari)}`}
                                                >
                                                    {getStatusLabel(activity.jenis_hari)}
                                                </span>

                                                <select
                                                    value={activity.jenis_hari}
                                                    onChange={(e) =>
                                                        updateActivity(index, 'jenis_hari', e.target.value)
                                                    }
                                                    className="rounded-md border border-[#b98b61] bg-white px-3 py-2 text-sm font-semibold text-[#3f2415] shadow-sm focus:border-[#c26a28] focus:ring-[#c26a28]"
                                                >
                                                    <option value="masuk">Masuk</option>
                                                    <option value="libur_nasional">Libur Nasional</option>
                                                    <option value="cuti_bersama">Cuti Bersama</option>
                                                    <option value="libur_instansi">Libur Instansi</option>
                                                    <option value="izin">Izin</option>
                                                    <option value="sakit">Sakit</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <div className="grid gap-4 lg:grid-cols-3">
                                            <div>
                                                <label className="mb-2 block text-sm font-bold text-[#3f2415]">
                                                    Kegiatan
                                                </label>

                                                <textarea
                                                    value={activity.kegiatan}
                                                    onChange={(e) =>
                                                        updateActivity(index, 'kegiatan', e.target.value)
                                                    }
                                                    rows="7"
                                                    className="w-full rounded-md border border-[#d8c6b3] bg-[#fffaf5] px-3 py-2 text-sm leading-relaxed text-[#2f261f] shadow-sm focus:border-[#c26a28] focus:ring-[#c26a28]"
                                                    placeholder="Contoh: Digitalisasi Data Arsip"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-bold text-[#3f2415]">
                                                    Langkah Kerja
                                                </label>

                                                <textarea
                                                    value={activity.langkah_kerja}
                                                    onChange={(e) =>
                                                        updateActivity(index, 'langkah_kerja', e.target.value)
                                                    }
                                                    rows="7"
                                                    className="w-full rounded-md border border-[#d8c6b3] bg-[#fffaf5] px-3 py-2 text-sm leading-relaxed text-[#2f261f] shadow-sm focus:border-[#c26a28] focus:ring-[#c26a28]"
                                                    placeholder={`Contoh:\n1. Menerima dokumen arsip.\n2. Melakukan input data.\n3. Memvalidasi data.`}
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-bold text-[#3f2415]">
                                                    Hasil
                                                </label>

                                                <textarea
                                                    value={activity.hasil}
                                                    onChange={(e) =>
                                                        updateActivity(index, 'hasil', e.target.value)
                                                    }
                                                    rows="7"
                                                    className="w-full rounded-md border border-[#d8c6b3] bg-[#fffaf5] px-3 py-2 text-sm leading-relaxed text-[#2f261f] shadow-sm focus:border-[#c26a28] focus:ring-[#c26a28]"
                                                    placeholder={`Contoh:\n1. Data berhasil diinput.\n2. Arsip tersusun lebih rapi.`}
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-5 rounded-md border border-[#d8c6b3] bg-[#fffaf5]">
                                            <div className="border-b border-[#d8c6b3] bg-[#ead7c3] px-4 py-3">
                                                <h4 className="text-sm font-bold text-[#3f2415]">
                                                    Dokumentasi Kegiatan
                                                </h4>
                                                <p className="mt-1 text-xs text-[#6f4a31]">
                                                    Foto yang diupload akan tampil pada kolom dokumentasi PDF.
                                                </p>
                                            </div>

                                            <div className="p-4">
                                                {activity.photos && activity.photos.length > 0 ? (
                                                    <div className="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                                        {activity.photos.map((photo) => (
                                                            <div
                                                                key={photo.id}
                                                                className="overflow-hidden rounded-md border border-[#d8c6b3] bg-white"
                                                            >
                                                                <img
                                                                    src={`/storage/${photo.foto}`}
                                                                    alt="Dokumentasi"
                                                                    className="h-36 w-full border-b border-[#d8c6b3] object-cover"
                                                                />

                                                                <div className="p-3">
                                                                    <p className="mb-3 min-h-5 text-sm text-[#5b351f]">
                                                                        {photo.keterangan || 'Tanpa keterangan'}
                                                                    </p>

                                                                    <button
                                                                        type="button"
                                                                        onClick={() => deletePhoto(photo.id)}
                                                                        className="rounded-md border border-red-700 bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-red-700"
                                                                    >
                                                                        Hapus
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <div className="mb-4 rounded-md border border-dashed border-[#b98b61] bg-white px-4 py-5 text-center text-sm text-[#6f4a31]">
                                                        Belum ada foto dokumentasi untuk hari ini.
                                                    </div>
                                                )}

                                                <form
                                                    onSubmit={(e) => uploadPhoto(e, activity.id)}
                                                    className="grid gap-3 md:grid-cols-[1fr_1fr_auto]"
                                                >
                                                    <input
                                                        type="file"
                                                        name="foto"
                                                        accept="image/png,image/jpeg,image/jpg,image/webp"
                                                        required
                                                        className="rounded-md border border-[#d8c6b3] bg-white p-2 text-sm text-[#3f2415] file:mr-3 file:rounded-md file:border-0 file:bg-[#ead7c3] file:px-3 file:py-2 file:text-sm file:font-bold file:text-[#3f2415]"
                                                    />

                                                    <input
                                                        type="text"
                                                        name="keterangan"
                                                        placeholder="Keterangan foto, contoh: Input data arsip"
                                                        className="rounded-md border border-[#d8c6b3] bg-white px-3 py-2 text-sm text-[#2f261f] shadow-sm focus:border-[#c26a28] focus:ring-[#c26a28]"
                                                    />

                                                    <button
                                                        type="submit"
                                                        disabled={uploadingActivityId === activity.id}
                                                        className="rounded-md border border-[#7c3f18] bg-[#5b351f] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#3f2415] disabled:opacity-60"
                                                    >
                                                        {uploadingActivityId === activity.id
                                                            ? 'Mengupload...'
                                                            : 'Upload Foto'}
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-[#d8c6b3] bg-[#ead7c3] px-5 py-4">
                            <div className="flex flex-col justify-end gap-3 md:flex-row">
                                <Link
                                    href={route('weekly-reports.index')}
                                    className="rounded-md border border-[#7c3f18] bg-[#6f4a31] px-6 py-2 text-center text-sm font-bold text-white transition hover:bg-[#4a2414]"
                                >
                                    Kembali
                                </Link>

                                <a
                                    href={route('weekly-reports.preview', weeklyReport.id)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-md border border-[#7c3f18] bg-[#5b351f] px-6 py-2 text-center text-sm font-bold text-white transition hover:bg-[#3f2415]"
                                >
                                    Preview PDF
                                </a>

                                <button
                                    type="button"
                                    onClick={simpanLaporan}
                                    disabled={processing}
                                    className="rounded-md border border-[#7c3f18] bg-[#c26a28] px-6 py-2 text-sm font-bold text-white transition hover:bg-[#a9551f] disabled:opacity-60"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Laporan'}
                                </button>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}
