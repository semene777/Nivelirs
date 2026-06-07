import { motion } from "framer-motion";
import { TrendingUp, Users, Target, Award } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const growthData = [
  { period: "До навчання", sales: 100, label: "База" },
  { period: "1 міс.", sales: 118, label: "+18%" },
  { period: "3 міс.", sales: 142, label: "+42%" },
  { period: "6 міс.", sales: 168, label: "+68%" },
  { period: "12 міс.", sales: 215, label: "+115%" },
];

const metrics = [
  {
    icon: TrendingUp,
    value: "+115%",
    label: "Зростання продажів",
    description: "Через 12 місяців після впровадження системи навчання",
  },
  {
    icon: Users,
    value: "120+",
    label: "Співробітників навчено",
    description: "Торгові представники, мерчандайзери, менеджери",
  },
  {
    icon: Target,
    value: "+38%",
    label: "Конверсія візитів",
    description: "Частка візитів, що завершилися замовленням",
  },
  {
    icon: Award,
    value: "92%",
    label: "Утримання знань",
    description: "Підсумкова атестація після навчання «Техніки продажів»",
  },
];

const SalesGrowth = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-ice scroll-mt-20" id="case-strauss">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Кейс клієнта
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Зліт продажів після навчання
          </h2>
          <p className="text-lg text-muted-foreground">
            На прикладі компанії <span className="font-semibold text-foreground">Домова кухня</span> —
            як системне корпоративне навчання збільшило виручку та керованість команди.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-card rounded-2xl border border-border/60 p-6 md:p-8 shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground leading-tight">
                  Динаміка продажів Домова кухня
                </h3>
                <p className="text-sm text-muted-foreground">База = 100% (стан до навчання)</p>
              </div>
            </div>

            <div className="h-[280px] md:h-[320px] -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(217 100% 55%)" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="hsl(217 100% 55%)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 88%)" vertical={false} />
                  <XAxis
                    dataKey="period"
                    stroke="hsl(220 15% 45%)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="hsl(220 15% 45%)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(0 0% 100%)",
                      border: "1px solid hsl(220 20% 88%)",
                      borderRadius: 12,
                      boxShadow: "0 8px 24px -8px rgba(0,0,0,0.15)",
                    }}
                    formatter={(value: number) => [`${value}%`, "Продажі"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="hsl(217 100% 55%)"
                    strokeWidth={3}
                    fill="url(#salesGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {growthData.map((d) => (
                <div
                  key={d.period}
                  className="rounded-xl bg-muted/50 p-3 text-center border border-border/40"
                >
                  <div className="text-xs text-muted-foreground">{d.period}</div>
                  <div className="text-base font-semibold text-foreground">{d.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                className="bg-card rounded-2xl border border-border/60 p-5 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <m.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-2xl font-bold gradient-text leading-none mb-1">{m.value}</div>
                    <div className="text-sm font-semibold text-foreground">{m.label}</div>
                    <p className="text-xs text-muted-foreground mt-1 leading-snug">{m.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 bg-card border-l-4 border-primary rounded-r-2xl p-6 md:p-8 max-w-4xl shadow-sm"
        >
          <p className="text-base md:text-lg text-foreground leading-relaxed">
            Команда Nivelir вибудувала системне навчання під специфіку нашого FMCG-каналу:
            від планування візиту до роботи із запереченнями. Через рік ми побачили не лише
            зростання обороту, а й передбачуваний результат у кожній команді.
          </p>
          <footer className="mt-4 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Домова кухня</span> — про результати
            корпоративного навчання
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default SalesGrowth;
