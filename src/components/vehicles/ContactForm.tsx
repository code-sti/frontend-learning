"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { FormCheckbox } from "../form/FormCheckbox";
import { FormInput } from "../form/FormInput";
import Link from "next/link";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  firstName: z.string().min(2, "First name required"),
  lastName: z.string().min(2, "Last name required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(6, "Invalid phone number"),
  marketing: z.boolean().optional(),
  privacy: z.boolean().refine((val) => val === true, {
    message: "You must accept the privacy policy",
  }),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms & conditions",
  }),
});

export default function ContactForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      marketing: false,
      privacy: false,
      terms: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Form submitted:", values);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 tracking-wider h-full"
      >
        <FormInput
          control={form.control}
          name="title"
          label="Select Title*"
          placeholder="Please select title"
        />
        <FormInput
          control={form.control}
          name="firstName"
          label="First Name*"
          placeholder="Enter your first name"
        />
        <FormInput
          control={form.control}
          name="lastName"
          label="Last Name*"
          placeholder="Enter your last name"
        />
        <FormInput
          control={form.control}
          name="email"
          type="email"
          label="Email*"
          placeholder="Enter your email"
        />
        <FormInput
          control={form.control}
          name="phone"
          label="Phone*"
          placeholder="Enter your phone number"
        />
        <p className="font-light tracking-widest text-xs md:text-sm">
          This contact information will be used to complete your order once your
          vehicle is available. The dealer you selected will contact you to
          complete the order and arrange delivery.
        </p>
        <p className="tracking-widest text-xs md:text-sm">
          I consent to have my data processed for receiving personalised
          communications by (please tick the relevant boxes):
        </p>
        <FormCheckbox
          control={form.control}
          name="marketing"
          label="Marketing Opt-In"
        />
        <hr className="border" />
        <FormCheckbox
          control={form.control}
          name="privacy"
          label="I consent to the privacy policy"
        />
        <p className="font-light tracking-widest text-xs md:text-sm">
          Our Privacy Policy contains further details regarding how you can
          access or correct intormation we hold about you, how you can make a
          privacy related complaint, how that complaint will be dealt with and
          the extent to which your intormation may be disclosed to overseas
          recipients.
        </p>
        <FormCheckbox
          control={form.control}
          name="terms"
          label="I consent to the terms & conditions"
        />
        <Link
          href={"#"}
          className="text-sm tracking-widest font-light underline capitalize"
        >
          terms & conditions
        </Link>
      </form>
    </Form>
  );
}
