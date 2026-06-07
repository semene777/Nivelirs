import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Users, GraduationCap, CheckCircle2, BookOpen, BadgePercent, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/data/coursesData";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationDialog from "@/components/dialogs/ConsultationDialog";
import { useState } from "react";

const CoursePage = () => {
    const { slug } = useParams<{ slug: string }>();
    const course = courses.find((c) => c.slug === slug);
    const [isConsultationOpen, setIsConsultationOpen] = useState(false);

    if (!course) {
        return (
            <main className="min-h-screen">
                <Navbar />
                <div className="container mx-auto px-6 pt-32 pb-24 text-center">
                    <h1 className="text-4xl font-serif font-bold mb-4">Навчання не знайдено</h1>
                    <p className="text-muted-foreground mb-8">На жаль, такого навчання не існує.</p>
                    <Link to="/">
                        <Button variant="gradient">Повернутися на головну</Button>
                    </Link>
                </div>
                <Footer />
            </main>
        );
    }

    const IconComponent = course.icon;

    return (
        <main className="min-h-screen">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-28 pb-20 overflow-hidden">
                <div className="absolute inset-0 hero-gradient" />
                <motion.div
                    className="absolute top-20 right-10 w-[400px] h-[400px] bg-blue-glow/10 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Link
                            to="/#courses"
                            className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-8 group"
                        >
                            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                            Усе навчання
                        </Link>

                        <div className="flex items-center gap-3 mb-6">
                            <Badge variant="secondary" className={course.categoryColor}>
                                {course.category}
                            </Badge>
                            <span className="text-primary-foreground/60 text-sm">{course.type}</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-foreground mb-6 max-w-3xl leading-tight">
                            «{course.title}»
                        </h1>
                        <p className="text-xl text-primary-foreground/70 max-w-2xl mb-8">
                            {course.description}
                        </p>

                        {/* Meta chips */}
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm font-medium">{course.duration}</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground">
                                <Users className="w-4 h-4" />
                                <span className="text-sm font-medium">{course.recommendedParticipants}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Audience & Format */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <GraduationCap className="w-6 h-6 text-primary" />
                                </div>
                                <h2 className="text-2xl font-serif font-bold text-foreground">Для кого це навчання</h2>
                            </div>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {course.audience}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                                    <IconComponent className="w-6 h-6 text-accent" />
                                </div>
                                <h2 className="text-2xl font-serif font-bold text-foreground">Формат навчання</h2>
                            </div>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {course.format}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            {course.skills.length > 0 && (
                <section className="py-20 bg-ice">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="mb-12"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                                Навички
                            </span>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                                Учасники навчання навчаться
                            </h2>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-4">
                            {course.skills.map((skill, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                                    className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                    <span className="text-foreground">{skill}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Program */}
            {course.program.length > 0 && (
                <section className="py-20 bg-background">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="mb-12"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                                Програма
                            </span>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                                Програма навчання
                            </h2>
                        </motion.div>

                        <div className="max-w-3xl">
                            {course.program.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                                    className="flex items-start gap-4 py-4 border-b border-border/50 last:border-b-0 group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                                        <span className="text-sm font-bold text-primary">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <span className="text-foreground pt-1">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Presentation placeholder */}
            {course.hasPresentationPlaceholder && (
                <section className="py-20 bg-ice">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="max-w-2xl mx-auto text-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                                <FileText className="w-8 h-8 text-primary" />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
                                Програма навчання
                            </h2>
                            <p className="text-muted-foreground text-lg mb-6">
                                Детальна програма навчання доступна у форматі презентації.
                            </p>
                            <Button
                                variant="gradient"
                                size="lg"
                                onClick={() => setIsConsultationOpen(true)}
                            >
                                <BookOpen className="w-5 h-5" />
                                Запросити програму
                            </Button>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Pricing */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="max-w-2xl mx-auto"
                    >
                        <div className="rounded-2xl border border-border/50 bg-card p-8 md:p-12 text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none" />
                            <div className="relative z-10">
                                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                                    Вартість
                                </span>

                                {course.pricing.price ? (
                                    <div className="mb-4">
                                        <span className="text-4xl md:text-5xl font-bold gradient-text">
                                            {course.pricing.price}
                                        </span>
                                    </div>
                                ) : null}

                                {course.pricing.note && (
                                    <p className="text-muted-foreground text-lg mb-6">{course.pricing.note}</p>
                                )}

                                {course.pricing.discount && (
                                    <div className="flex items-center justify-center gap-2 mb-6 px-4 py-3 rounded-xl bg-green-500/10">
                                        <BadgePercent className="w-5 h-5 text-green-600" />
                                        <span className="text-green-700 font-medium">{course.pricing.discount}</span>
                                    </div>
                                )}

                                <Button
                                    variant="gradient"
                                    size="lg"
                                    className="mt-4 group"
                                    onClick={() => setIsConsultationOpen(true)}
                                >
                                    Залишити заявку
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />

            <ConsultationDialog
                isOpen={isConsultationOpen}
                onClose={() => setIsConsultationOpen(false)}
                type="consultation"
            />
        </main>
    );
};

export default CoursePage;
