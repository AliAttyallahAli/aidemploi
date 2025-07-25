export function PageHeader({ title, description }: { title: string; description: string }) {
    return (
        <div className="bg-muted/50">
            <div className="container mx-auto px-4 md:px-6 py-12 text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">{title}</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{description}</p>
            </div>
        </div>
    );
}
