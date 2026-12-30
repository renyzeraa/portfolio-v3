import { useContent } from "../../content";

export function FaqSection() {
    const { faq } = useContent();

    return (
        <section id="faq" className="py-16 sm:py-20 lg:py-24 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-3xl sm:text-4xl mb-12 text-center">{faq.title}</h2>
                    <div className="space-y-8">
                        {faq.items.map((item) => (
                            <div key={item.question}>
                                <h3 className="text-lg sm:text-xl mb-2">{item.question}</h3>
                                <p className="text-base text-muted-foreground wrap-break-word">{item.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
