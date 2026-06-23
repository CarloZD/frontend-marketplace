export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 dark:bg-zinc-950 dark:border-zinc-800 mt-auto transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="text-center text-sm text-gray-500 dark:text-zinc-500">
                    &copy; {new Date().getFullYear()} ProductStore. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
}
