import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Link } from "../ui/link";
import { useContent } from "../../content";

export function ProjectsSection() {
    const { projects } = useContent();

    return (
        <section id="projects" className="py-16 sm:py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-3xl sm:text-4xl mb-12 text-center">{projects.title}</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.items.map((project) => (
                            <Card key={project.name} className="h-full flex flex-col">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-lg">
                                        {project.name}
                                        <ExternalLink className="h-4 w-4" />
                                    </CardTitle>
                                    <CardDescription>{project.summary}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-1 flex flex-col">
                                    <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag) => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <Link href={project.code} className="flex-1">
                                            <Github className="mr-2 h-4 w-4" />
                                            {projects.code}<span className="sr-only"> - {project.name}</span>
                                        </Link>
                                        <Link href={project.demo} className="flex-1">
                                            <ExternalLink className="mr-2 h-4 w-4" />
                                            {projects.demo}<span className="sr-only"> - {project.name}</span>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
