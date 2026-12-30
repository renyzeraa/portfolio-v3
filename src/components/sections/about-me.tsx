import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Link } from "../ui/link";
import { useContent } from "../../content";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../../seo/site";

export function AboutMeSection() {
    const { about } = useContent();

    return (
        <section id="about" className="py-16 sm:py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-3xl sm:text-4xl mb-12 text-center">{about.title}</h2>
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        <div className="space-y-6">
                            {about.paragraphs.map((text) => (
                                <p key={text} className="text-base sm:text-lg">{text}</p>
                            ))}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href={GITHUB_URL}>
                                    <Github className="mr-2 h-4 w-4" /> GitHub
                                </Link>
                                <Link href={LINKEDIN_URL}>
                                    <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
                                </Link>
                            </div>
                        </div>
                        <div className="mt-8 lg:mt-0">
                            <Card>
                                <CardContent className="pt-6">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <Mail className="h-5 w-5 text-muted-foreground shrink-0" />
                                            <a href={`mailto:${EMAIL}`} className="break-all hover:underline">{EMAIL}</a>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
                                            <span>{about.location}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
