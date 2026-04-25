import { createFileRoute } from "@tanstack/react-router";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { useForm } from "@tanstack/react-form";

import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";

import { toast } from "sonner";

import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { InputGroup, InputGroupInput, InputGroupText } from "@/components/ui/input-group";

export const Route = createFileRoute("/")({
  component: Home,
});

const formSchema = z.object({
  title: z.string().min(5, "لازم اكتر من 5 حروف").max(32, "لأ كده كتير"),
  description: z.string().min(20, "الوصف هيفرق معانا فالمقارنة زود شوية").max(100, "كدة حلو اوي"),
  price: z.number().min(5, "هو فيه حاجة سعرها أقل من 5 جنية"),
  images: z
    .array(z.file().mime(["image/jpeg", "image/png"]).max(1_000_000, "كبيرة علينا"))
    .max(5, "حلو كدة أوي")
    .min(1, "فين الصور"),
});

function Home() {
  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      images: [] as File[],
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async () => {
      toast("ضيفنا المنتج يملك 👑", {
        description: "هنبص عليه ونشوف نقدر نقارنة بأيه",
        position: "bottom-right",
      });
    },
  });
  return (
    <Dialog>
      <DialogTrigger className={buttonVariants()}>حط منتج جديد</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>منتج جديد</DialogTitle>
          <DialogDescription>ضيف منتج عندنا عشان نقدر نقارنه مع بقيت المنتجات</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field
              name="title"
              children={(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>اسم المنتج</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="مثال: تيشرت من زارا"
                      autoComplete="off"
                    />
                    <FieldDescription>
                      ممكن متسقبلا اسم المنتج يتعدل بناءا علي طلب الناس
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            />
            <form.Field
              name="description"
              children={(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>اوصف المنتج</FieldLabel>
                    <Textarea placeholder="مثال: تيشرت نص كم من زارا قطن" />
                    <FieldDescription>اكتب وصف كويس عشان نقدر نقارن مظبوط</FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            />

            <form.Field
              name="price"
              children={(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>سعر المنتج</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                        aria-invalid={isInvalid}
                        type="number"
                        autoComplete="off"
                      />
                      <InputGroupText className="me-2">جنية</InputGroupText>
                    </InputGroup>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            />

            <form.Field
              name="images"
              children={(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>صور المنتج</FieldLabel>
                    <Input type="file" multiple />
                    <FieldDescription>يفضل يكون صور واضحة تميز المنتج</FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            />
          </FieldGroup>
          <div className="flex justify-end mt-3 gap-1">
            <Button type="submit">أرفع المنتج</Button>
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              ابدأ من الأول
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
