import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { courses as coursesData, type Course as CourseData } from "@/data/coursesData";
import CourseDialog from "@/components/dialogs/CourseDialog";

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseData | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const handleCourseClick = (course: CourseData) => {
    setSelectedCourse(course);
    setIsDialogOpen(true);
  };

  return (
    <section className="py-24 bg-ice scroll-mt-20" id="courses">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Навчання
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Комплексні програми навчання від практиків з реальним досвідом.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {coursesData.map((course, index) => (
            <motion.div
              key={course.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div
                className="group h-full bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-pointer relative overflow-hidden"
                onClick={() => handleCourseClick(course)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="secondary" className={course.categoryColor}>
                      {course.category}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{course.type}</span>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <course.icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2 group-hover:text-primary transition-colors">
                    «{course.title}»
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                    {course.description}
                  </p>

                  {course.videoUrl && (
                    <button
                      className="flex items-center justify-center w-full gap-2 px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-xl transition-colors shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(course.videoUrl, "_blank");
                      }}
                    >
                      <PlayCircle className="w-4 h-4" />
                      Відео
                    </button>
                  )}

                  <div className="pt-4 mt-auto border-t border-border/50">
                    <div className="flex items-center gap-3 min-w-0 w-full">
                      <Avatar
                        className={`h-14 w-14 shrink-0 ring-2 ring-offset-2 ring-offset-background shadow-sm ${
                          course.instructorPhotoFrame ?? "ring-primary/35"
                        }`}
                      >
                        {course.instructorPhoto && (
                          <AvatarImage
                            src={course.instructorPhoto}
                            alt={course.instructorPhotoAlt ?? course.instructor ?? "Тренер навчання"}
                            className="object-cover"
                            style={{ objectPosition: course.instructorPhotoPosition ?? "center" }}
                          />
                        )}
                        <AvatarFallback>
                          {course.instructor ? getInitials(course.instructor) : "Т"}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground/80 mb-1">
                          Веде навчання
                        </p>
                        <p className="font-medium text-foreground leading-tight text-sm break-words">
                          {course.instructor ?? "Тренера уточнюємо"}
                        </p>
                        {course.company && (
                          <p className="text-xs text-primary leading-snug mt-1 break-words">
                            {course.company}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors group"
          >
            Записатися на навчання
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      <CourseDialog
        course={selectedCourse}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </section>
  );
};

export default Courses;
