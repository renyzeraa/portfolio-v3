import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useContent } from "../../content";

export function ServicesSection() {
    const { services } = useContent();

    return (
        <section id="services" className="py-16 sm:py-20 lg:py-24 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-3xl sm:text-4xl mb-4 text-center">{services.title}</h2>
                    <p className="text-base sm:text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">{services.intro}</p>
                    <div className="grid md:grid-cols-3 gap-6">
                        {services.items.map((service) => (
                            <Card key={service.name}>
                                <CardHeader>
                                    <CardTitle className="text-lg leading-snug">{service.name}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm sm:text-base text-muted-foreground">{service.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
