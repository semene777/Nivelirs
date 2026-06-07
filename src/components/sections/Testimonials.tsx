import { useState } from "react";
import { motion } from "framer-motion";
import { Quote, ZoomIn } from "lucide-react";
import { testimonials } from "@/data/testimonialsData";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
} from "@/components/ui/dialog";

const Testimonials = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selected = testimonials.find((t) => t.id === selectedId);

  return (
    <section
      className="py-24 bg-gradient-to-b from-ice to-background scroll-mt-20"
      id="testimonials"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Відгуки
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Відгуки наших партнерів
          </h2>
          <p className="text-lg text-muted-foreground">
            Оригінальні листи подяки від компаній, з якими ми співпрацювали
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Dialog key={testimonial.id}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  onClick={() => setSelectedId(testimonial.id)}
                  className="group relative bg-card rounded-2xl border border-border/60 overflow-hidden cursor-pointer hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-muted/30">
                    <img
                      src={testimonial.imageUrl}
                      alt={`Відгук ${testimonial.company}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-2 text-white">
                      <ZoomIn className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        Збільшити
                      </span>
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/90 flex items-center justify-center">
                      <Quote className="w-4 h-4 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="p-4 border-t border-border/40">
                    <h3 className="font-semibold text-foreground text-sm">
                      {testimonial.company}
                    </h3>
                  </div>
                </motion.div>
              </DialogTrigger>

              <DialogContent className="bg-transparent border-none shadow-none p-0 max-h-[90vh]">
                {selected && selected.id === testimonial.id && (
                  <div className="flex flex-col items-center max-h-[90vh] overflow-auto rounded-xl">
                    <h3 className="text-white text-lg font-semibold mb-4 text-center">
                      Відгук {testimonial.company}
                    </h3>
                    <img
                      src={testimonial.imageUrl}
                      alt={`Відгук ${testimonial.company}`}
                      className="max-h-[80vh] w-auto rounded-lg shadow-2xl"
                    />
                  </div>
                )}
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
