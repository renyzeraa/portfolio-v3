import { Link } from './ui/link';

export function NotFound() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
            <h1 className="text-3xl sm:text-4xl">Página não encontrada</h1>
            <p className="text-muted-foreground">O endereço que você tentou acessar não existe.</p>
            <Link href="/">Voltar para o início</Link>
        </main>
    );
}
