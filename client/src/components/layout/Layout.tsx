import Navbar from './Navbar';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#030712]">
            {/* Main content - responsive width */}
            <main className="w-full max-w-md mx-auto px-4 pb-24 md:max-w-2xl lg:max-w-4xl">
                {children}
            </main>
            <Navbar />
        </div>
    );
}