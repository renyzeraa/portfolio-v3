import { Award, Calendar, GraduationCap, Languages } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { useContent } from "../../content";

export function EducationSection() {
    const { education } = useContent();
    const { degree, certificates } = education;

    return (
        <section id="education" className="py-16 sm:py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-3xl sm:text-4xl mb-12 text-center">{education.title}</h2>
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                        <div>
                            <h3 className="text-xl sm:text-2xl mb-6 flex items-center gap-2">
                                <GraduationCap className="h-5 w-5" />
                                {education.degreeHeading}
                            </h3>
                            <Card>
                                <CardHeader>
                                    <CardTitle as="h4" className="text-lg sm:text-xl">{degree.name}</CardTitle>
                                    <CardDescription className="text-base">{degree.school}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                                        <Calendar className="h-4 w-4" />
                                        <span>{degree.period}</span>
                                    </div>
                                    <p className="text-sm sm:text-base">{degree.description}</p>
                                </CardContent>
                            </Card>
                        </div>

                        <div>
                            <h3 className="text-xl sm:text-2xl mb-6 flex items-center gap-2">
                                <Award className="h-5 w-5" />
                                {education.certificatesHeading}
                            </h3>
                            <Card>
                                <CardContent className="pt-6">
                                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                                        {certificates.map((name) => <li key={name}>{name}</li>)}
                                    </ul>
                                </CardContent>
                            </Card>
                            <h3 className="text-xl sm:text-2xl mt-8 mb-6 flex items-center gap-2">
                                <Languages className="h-5 w-5" />
                                {education.languagesHeading}
                            </h3>
                            <ul className="flex flex-wrap gap-2">
                                {education.languages.map((name) => (
                                    <li key={name}><Badge variant="outline" className="text-sm">{name}</Badge></li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
