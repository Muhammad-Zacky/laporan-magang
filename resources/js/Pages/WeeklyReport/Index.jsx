import { Head, Link, router } from '@inertiajs/react';

export default function Index({ internship, weeklyReports = [], message = null }) {
    const totalReports = weeklyReports.length;
    const completedReports = weeklyReports.filter((report) => report.status === 'selesai').length;
    const draftReports = totalReports - completedReports;
    const progressPercentage = totalReports > 0 ? Math.round((completedReports / totalReports) * 100) : 0;

    const generateReports = () => {
        if (confirm('Generate ulang laporan mingguan? Data lama akan dihapus dan dibuat ulang dari awal.')) {
            router.post(route('weekly-reports.generate'));
        }
    };

    const formatTanggal = (tanggal) => {
        if (!tanggal) return '-';

        return new Date(tanggal).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    const getStatusBadge = (status) => {
        if (status === 'selesai') {
            return (
                <span className="inline-flex rounded-md border border-green-700 bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-green-800">
                    Selesai
                </span>
            );
        }

        return (
            <span className="inline-flex rounded-md border border-orange-700 bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-800">
                Draft
            </span>
        );
    };

    return (
        <>
            <Head title="Laporan Magang" />

            <div className="min-h-screen bg-[#f4eee7] text-[#2f261f]">
                <div className="border-b border-[#5a321d] bg-[#4a2414]">
                    <div className="mx-auto max-w-7xl px-4 py-8">
                        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d9b08c]">
                                    Sistem Generator Laporan PKL
                                </p>

                                <h1 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
                                    Laporan Magang Mingguan
                                </h1>

                                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#f3dfcc]">
                                    Kelola laporan mingguan, isi kegiatan harian, unggah dokumentasi,
                                    preview PDF, dan download laporan dengan format yang rapi.
                                </p>
                            </div>

                            <div>
                                <button
                                    onClick={generateReports}
                                    className="rounded-md border border-[#f0c59f] bg-[#c26a28] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#a9551f]"
                                >
                                    Generate Minggu Otomatis
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <main className="mx-auto max-w-7xl px-4 py-8">
                    {message && (
                        <div className="mb-6 rounded-md border border-[#c26a28] bg-[#fff7ed] px-4 py-3 text-sm font-medium text-[#7c3f18]">
                            {message}
                        </div>
                    )}

                    <section className="mb-6 grid gap-4 md:grid-cols-4">
                        <div className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                Nama Mahasiswa
                            </p>
                            <p className="mt-2 text-base font-bold text-[#2f261f]">
                                {internship?.student?.nama || '-'}
                            </p>
                        </div>

                        <div className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                NIM
                            </p>
                            <p className="mt-2 text-base font-bold text-[#2f261f]">
                                {internship?.student?.nim || '-'}
                            </p>
                        </div>

                        <div className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                Total Laporan
                            </p>
                            <p className="mt-2 text-base font-bold text-[#2f261f]">
                                {totalReports} Minggu
                            </p>
                        </div>

                        <div className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                Progress
                            </p>
                            <p className="mt-2 text-base font-bold text-[#2f261f]">
                                {progressPercentage}%
                            </p>
                        </div>
                    </section>

                    <section className="mb-6 grid gap-6 lg:grid-cols-3">
                        <div className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] shadow-sm lg:col-span-2">
                            <div className="border-b border-[#d8c6b3] bg-[#ead7c3] px-5 py-4">
                                <h2 className="text-lg font-bold text-[#3f2415]">
                                    Informasi Magang
                                </h2>
                                <p className="mt-1 text-sm text-[#6f4a31]">
                                    Data berikut digunakan pada cover dan isi laporan PDF.
                                </p>
                            </div>

                            <div className="grid gap-0 md:grid-cols-2">
                                <div className="border-b border-[#e4d2bf] px-5 py-4 md:border-r">
                                    <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                        Instansi
                                    </p>
                                    <p className="mt-1 font-semibold text-[#2f261f]">
                                        {internship?.nama_instansi || '-'}
                                    </p>
                                </div>

                                <div className="border-b border-[#e4d2bf] px-5 py-4">
                                    <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                        Periode Magang
                                    </p>
                                    <p className="mt-1 font-semibold text-[#2f261f]">
                                        {formatTanggal(internship?.tanggal_mulai)} s/d {formatTanggal(internship?.tanggal_selesai)}
                                    </p>
                                </div>

                                <div className="border-b border-[#e4d2bf] px-5 py-4 md:border-r">
                                    <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                        Program Studi
                                    </p>
                                    <p className="mt-1 font-semibold text-[#2f261f]">
                                        {internship?.student?.program_studi || '-'}
                                    </p>
                                </div>

                                <div className="border-b border-[#e4d2bf] px-5 py-4">
                                    <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                        Jurusan
                                    </p>
                                    <p className="mt-1 font-semibold text-[#2f261f]">
                                        {internship?.student?.jurusan || '-'}
                                    </p>
                                </div>

                                <div className="px-5 py-4 md:border-r md:border-[#e4d2bf]">
                                    <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                        Pembimbing Lapangan
                                    </p>
                                    <p className="mt-1 font-semibold text-[#2f261f]">
                                        {internship?.pembimbing_lapangan || '-'}
                                    </p>
                                </div>

                                <div className="border-t border-[#e4d2bf] px-5 py-4 md:border-t-0">
                                    <p className="text-xs font-bold uppercase tracking-wide text-[#8a5a38]">
                                        Tahun Ajaran
                                    </p>
                                    <p className="mt-1 font-semibold text-[#2f261f]">
                                        {internship?.student?.tahun_ajaran || '-'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] shadow-sm">
                            <div className="border-b border-[#d8c6b3] bg-[#ead7c3] px-5 py-4">
                                <h2 className="text-lg font-bold text-[#3f2415]">
                                    Ringkasan Status
                                </h2>
                                <p className="mt-1 text-sm text-[#6f4a31]">
                                    Rekap progres laporan mingguan.
                                </p>
                            </div>

                            <div className="p-5">
                                <div className="mb-2 flex justify-between text-sm font-bold text-[#3f2415]">
                                    <span>Progress Laporan</span>
                                    <span>{progressPercentage}%</span>
                                </div>

                                <div className="h-3 overflow-hidden rounded-full border border-[#b98b61] bg-[#ead7c3]">
                                    <div
                                        className="h-full bg-[#c26a28]"
                                        style={{ width: `${progressPercentage}%` }}
                                    ></div>
                                </div>

                                <div className="mt-5 grid grid-cols-2 border border-[#d8c6b3]">
                                    <div className="border-r border-[#d8c6b3] bg-white px-4 py-5 text-center">
                                        <p className="text-2xl font-bold text-green-800">
                                            {completedReports}
                                        </p>
                                        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[#6f4a31]">
                                            Selesai
                                        </p>
                                    </div>

                                    <div className="bg-white px-4 py-5 text-center">
                                        <p className="text-2xl font-bold text-[#c26a28]">
                                            {draftReports}
                                        </p>
                                        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[#6f4a31]">
                                            Draft
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 rounded-md border border-[#d8c6b3] bg-[#fff4e8] p-4 text-sm leading-relaxed text-[#5b351f]">
                                    Isi laporan per minggu, simpan perubahan, lalu gunakan Preview PDF untuk mengecek format sebelum diunduh.
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-md border border-[#d8c6b3] bg-[#fffaf5] shadow-sm">
                        <div className="border-b border-[#d8c6b3] bg-[#ead7c3] px-5 py-4">
                            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                                <div>
                                    <h2 className="text-lg font-bold text-[#3f2415]">
                                        Daftar Laporan Mingguan
                                    </h2>
                                    <p className="mt-1 text-sm text-[#6f4a31]">
                                        Pilih minggu untuk mengisi kegiatan, melihat preview, atau mengunduh PDF.
                                    </p>
                                </div>

                                <div className="rounded-md border border-[#b98b61] bg-[#fffaf5] px-4 py-2 text-sm font-bold text-[#5b351f]">
                                    {totalReports} Data Laporan
                                </div>
                            </div>
                        </div>

                        {weeklyReports.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left text-sm">
                                    <thead>
                                        <tr className="bg-[#4a2414] text-white">
                                            <th className="border border-[#2f160c] px-4 py-3 font-bold">
                                                Minggu
                                            </th>
                                            <th className="border border-[#2f160c] px-4 py-3 font-bold">
                                                Tanggal Mulai
                                            </th>
                                            <th className="border border-[#2f160c] px-4 py-3 font-bold">
                                                Tanggal Selesai
                                            </th>
                                            <th className="border border-[#2f160c] px-4 py-3 font-bold">
                                                Status
                                            </th>
                                            <th className="border border-[#2f160c] px-4 py-3 text-center font-bold">
                                                Aksi
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {weeklyReports.map((report, index) => (
                                            <tr
                                                key={report.id}
                                                className={index % 2 === 0 ? 'bg-white' : 'bg-[#fff4e8]'}
                                            >
                                                <td className="border border-[#d8c6b3] px-4 py-3 font-semibold text-[#2f261f]">
                                                    Minggu Ke-{report.minggu_ke}
                                                </td>

                                                <td className="border border-[#d8c6b3] px-4 py-3 text-[#2f261f]">
                                                    {formatTanggal(report.tanggal_mulai_minggu)}
                                                </td>

                                                <td className="border border-[#d8c6b3] px-4 py-3 text-[#2f261f]">
                                                    {formatTanggal(report.tanggal_selesai_minggu)}
                                                </td>

                                                <td className="border border-[#d8c6b3] px-4 py-3">
                                                    {getStatusBadge(report.status)}
                                                </td>

                                                <td className="border border-[#d8c6b3] px-4 py-3">
                                                    <div className="flex flex-wrap justify-center gap-2">
                                                        <Link
                                                            href={route('weekly-reports.edit', report.id)}
                                                            className="rounded-md border border-[#7c3f18] bg-[#c26a28] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#a9551f]"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <a
                                                            href={route('weekly-reports.preview', report.id)}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="rounded-md border border-[#7c3f18] bg-[#5b351f] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#3f2415]"
                                                        >
                                                            Preview
                                                        </a>

                                                        <a
                                                            href={route('weekly-reports.download-pdf', report.id)}
                                                            className="rounded-md border border-[#7c3f18] bg-[#6f4a31] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#4a2414]"
                                                        >
                                                            Download
                                                        </a>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="bg-white px-6 py-12 text-center">
                                <h3 className="text-xl font-bold text-[#3f2415]">
                                    Belum Ada Laporan Mingguan
                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6f4a31]">
                                    Klik tombol Generate Minggu Otomatis untuk membuat daftar laporan berdasarkan periode magang.
                                </p>

                                <button
                                    onClick={generateReports}
                                    className="mt-6 rounded-md border border-[#7c3f18] bg-[#c26a28] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#a9551f]"
                                >
                                    Generate Sekarang
                                </button>
                            </div>
                        )}
                    </section>
                </main>
            </div>
        </>
    );
}
