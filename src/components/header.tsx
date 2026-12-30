import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { useState } from "react";
import { useContent, useLocale } from "../content";
import { LOCALE_INFO, PERSON_NAME } from "../seo/site";

const SECTIONS = ['about', 'services', 'experience', 'education', 'contact'] as const;

export function Header() {
    const { nav, a11y } = useContent();
    const locale = useLocale();
    const [activeSection, setActiveSection] = useState<string>('about');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const otherLocale = locale === 'pt' ? 'en' : 'pt';

    const languageLink = (
        <Button asChild variant="outline" size="sm">
            <a
                href={LOCALE_INFO[otherLocale].path}
                hrefLang={LOCALE_INFO[otherLocale].htmlLang}
                lang={LOCALE_INFO[otherLocale].htmlLang}
                title={a11y.switchLanguage}
            >
                {otherLocale.toUpperCase()}
                <span className="sr-only"> - {a11y.switchLanguage}</span>
            </a>
        </Button>
    );

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <a href={LOCALE_INFO[locale].path} className="text-xl sm:text-2xl tracking-tight">
                        {PERSON_NAME}
                    </a>

                    <nav aria-label={a11y.mainNav} className="hidden lg:flex items-center space-x-1">
                        {SECTIONS.map((id) => (
                            <Button
                                key={id}
                                asChild
                                variant={activeSection === id ? 'default' : 'ghost'}
                                size="sm"
                                className="px-4"
                            >
                                <a href={`#${id}`} onClick={() => setActiveSection(id)}>{nav[id]}</a>
                            </Button>
                        ))}
                        {languageLink}
                    </nav>

                    <div className="lg:hidden flex items-center gap-1">
                        {languageLink}
                        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="sm" className="px-2">
                                    <Menu className="h-5 w-5" />
                                    <span className="sr-only">{a11y.openMenu}</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-64" onCloseAutoFocus={(event) => event.preventDefault()}>
                                <SheetHeader>
                                    <SheetTitle className="sr-only">{a11y.menuTitle}</SheetTitle>
                                    <SheetDescription className="sr-only">{a11y.menuDescription}</SheetDescription>
                                </SheetHeader>
                                <nav aria-label={a11y.mainNav} className="flex flex-col space-y-4 mt-2">
                                    {SECTIONS.map((id) => (
                                        <Button
                                            key={id}
                                            asChild
                                            variant={activeSection === id ? 'default' : 'ghost'}
                                            className="justify-start"
                                        >
                                            <a
                                                href={`#${id}`}
                                                onClick={() => {
                                                    setActiveSection(id);
                                                    setIsMenuOpen(false);
                                                }}
                                            >
                                                {nav[id]}
                                            </a>
                                        </Button>
                                    ))}
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    )
}
