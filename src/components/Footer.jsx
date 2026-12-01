export default function Footer() {
    const tahun = new Date().getFullYear();
    
    return (
        <footer className="mt-auto bg-utama py-6 text-center text-sm text-white">
            <p>&copy; {tahun} Putri Dwi Paulia. Dibuat dengan Next.js di Kelas Industri UBIG.</p>
        </footer>
    );
}