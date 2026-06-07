import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, FileText, Clock, Users, Target, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { type Course } from "@/data/coursesData";

interface CourseDialogProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const CourseDialog = ({ isOpen, onClose, course }: CourseDialogProps) => {
  if (!course) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <course.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{course.title}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className={course.categoryColor}>
                        {course.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{course.type}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  aria-label="Закрити"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Про навчання</h3>
                  <p className="text-muted-foreground leading-relaxed">{course.description}</p>
                </div>

                {course.videoUrl && (
                  <button
                    className="flex items-center justify-center w-full gap-2 px-4 py-3 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-xl transition-colors mb-2"
                    onClick={() => window.open(course.videoUrl, "_blank")}
                  >
                    <PlayCircle className="w-5 h-5" />
                    Відео
                  </button>
                )}

                {course.instructor && (
                  <div className="rounded-2xl border border-primary/10 bg-primary/5 p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground/80 mb-4">Веде навчання</p>
                    <div className="flex items-center gap-4">
                      <Avatar
                        className={`h-20 w-20 shrink-0 ring-2 ring-offset-2 ring-offset-background shadow-sm ${
                          course.instructorPhotoFrame ?? "ring-primary/35"
                        }`}
                      >
                        {course.instructorPhoto && (
                          <AvatarImage
                            src={course.instructorPhoto}
                            alt={course.instructorPhotoAlt ?? course.instructor}
                            className="object-cover"
                            style={{ objectPosition: course.instructorPhotoPosition ?? "center" }}
                          />
                        )}
                        <AvatarFallback>{getInitials(course.instructor)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{course.instructor}</h3>
                        {course.company && <p className="text-sm text-primary mt-1">{course.company}</p>}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-muted/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Clock className="w-4 h-4" />
                      <span className="font-semibold">Тривалість</span>
                    </div>
                    <p className="text-sm text-foreground">{course.duration}</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Users className="w-4 h-4" />
                      <span className="font-semibold">Аудиторія</span>
                    </div>
                    <p className="text-sm text-foreground">{course.audience}</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Target className="w-4 h-4" />
                      <span className="font-semibold">Формат</span>
                    </div>
                    <p className="text-sm text-foreground">{course.format}</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="font-semibold">Рекомендовано</span>
                    </div>
                    <p className="text-sm text-foreground">{course.recommendedParticipants}</p>
                  </div>
                </div>

                {course.skills.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Учасники навчаться:</h3>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {course.skills.map((skill, index) => (
                        <li key={index} className="flex gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {course.program.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Програма навчання:</h3>
                    <ul className="space-y-3">
                      {course.program.map((item, index) => (
                        <li
                          key={index}
                          className="flex border-b border-border/50 pb-3 last:border-0 last:pb-0"
                        >
                          <span className="text-primary font-bold mr-3 w-4">{index + 1}.</span>
                          <span className="text-sm text-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0">
                      {course.pricing.price && (
                        <div className="text-2xl font-bold text-foreground break-words">{course.pricing.price}</div>
                      )}
                      {course.pricing.discount && (
                        <div className="text-sm text-primary font-medium mt-1 break-words">{course.pricing.discount}</div>
                      )}
                      {course.pricing.note && (
                        <div className="text-sm text-muted-foreground mt-1 break-words">{course.pricing.note}</div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-3 w-full lg:w-auto lg:shrink-0">
                      {course.hasPresentationPlaceholder && (
                        <a
                          href="#contact"
                          onClick={onClose}
                          className="flex items-center justify-center gap-2 px-5 py-3 bg-card hover:bg-muted text-foreground border border-border transition-colors rounded-xl font-medium text-sm whitespace-nowrap"
                        >
                          <FileText className="w-4 h-4 shrink-0" />
                          <span>Запросити презентацію</span>
                        </a>
                      )}

                      <a
                        href="#contact"
                        onClick={onClose}
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary/90 text-primary-foreground transition-colors rounded-xl font-medium text-sm whitespace-nowrap"
                      >
                        Записатися на навчання
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CourseDialog;