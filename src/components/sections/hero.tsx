import { Mail } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useContent } from "../../content";

const TECHNOLOGIES = ['TypeScript', 'React', 'Next.js', 'C#', '.NET', 'AI-first'];

export function HeroSection() {
    const { hero } = useContent();

    return (
        <section className="py-16 sm:py-20 lg:py-24 text-center bg-linear-to-br from-background to-muted">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6">{hero.title}</h1>
                    <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">{hero.subtitle}</p>
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8">
                        {TECHNOLOGIES.map((name) => (
                            <Badge key={name} variant="secondary" className="text-sm">{name}</Badge>
                        ))}
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button asChild size="lg" className="w-full sm:w-auto">
                            <a href="#about">{hero.primary}</a>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                            <a href="#contact"><Mail /> {hero.secondary}</a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
