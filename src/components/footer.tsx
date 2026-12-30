import { Linkedin, Mail } from "lucide-react";
import { Separator } from "./ui/separator";
import { Link } from "./ui/link";
import { useContent } from "../content";
import { EMAIL, LINKEDIN_URL, PERSON_NAME } from "../seo/site";

export function Footer() {
    const { footer, about } = useContent();
    const year = new Date().getFullYear()

    return (
        <footer className="border-t py-12 sm:py-16 bg-background" id="contact">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-xl sm:text-2xl mb-4">{footer.title}</h2>
                    <p className="text-muted-foreground mb-6 text-sm sm:text-base">{footer.text}</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                        <Link href={`mailto:${EMAIL}`}>
                            <Mail className="mr-2 h-4 w-4" />
                            {footer.email}
                        </Link>
                        <Link href={LINKEDIN_URL}>
                            <Linkedin className="mr-2 h-4 w-4" />
                            LinkedIn
                        </Link>
                    </div>
                    <Separator className="my-8" />
                    <address className="not-italic text-sm text-muted-foreground mb-2">
                        {PERSON_NAME} · {about.location}
                    </address>
                    {/* O ano do HTML pré-renderizado pode diferir do ano atual */}
                    <p className="text-sm text-muted-foreground" suppressHydrationWarning>
                        {`© ${year} ${PERSON_NAME}. ${footer.rights}`}
                    </p>
                </div>
            </div>
        </footer>
    )
}
