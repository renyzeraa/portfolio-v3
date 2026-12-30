import { Fragment } from "react";
import { Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { useContent } from "../../content";

export function WorkExperienceSection() {
    const { experience } = useContent();

    return (
        <section id="experience" className="py-16 sm:py-20 lg:py-24 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl">
                    <h2 className="text-3xl sm:text-4xl mb-12 text-center">{experience.title}</h2>
                    <div className="space-y-6 sm:space-y-8">
                        {experience.companies.map(({ roles, tags }) => (
                            <Card key={roles[0].company}>
                                {roles.map((role, index) => (
                                    <Fragment key={role.period}>
                                        <CardHeader>
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                                                <div className="flex-1">
                                                    <CardTitle className="text-lg sm:text-xl">{role.title}</CardTitle>
                                                    <CardDescription className="text-base">{role.company}</CardDescription>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Calendar className="h-4 w-4" />
                                                    <span>{role.period}</span>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base mb-4">
                                                {role.items.map((item) => <li key={item}>{item}</li>)}
                                            </ul>
                                            {index === roles.length - 1 && (
                                                <div className="flex flex-wrap gap-2">
                                                    {tags.map((tag) => <Badge key={tag} variant="outline">{tag}</Badge>)}
                                                </div>
                                            )}
                                        </CardContent>
                                    </Fragment>
                                ))}
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
