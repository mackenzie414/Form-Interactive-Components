import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod"; 
import { Input } from "../components/Input";
import { PasswordInput } from "../components/PasswordInput";
import { Textarea } from "../components/Textarea";
import { Select } from "../components/Select";
import { Button } from "../components/Button";

const registerSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(8, "Minimal 8 karakter"),
  bio: z.string().optional(),
  event: z.string().min(1, "Pilih salah satu event"),
});

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(registerSchema) 
  });

  const onSubmit = (data: any) => {
    console.log("Submit Data:", data); 
  };

  return (
  <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-8">
    <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
      Pendaftaran
    </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input 
          label="Nama" 
          name="name" 
          register={register} 
          error={errors.name?.message as string} 
          placeholder="Masukkan nama lengkap"
        />
        <Input 
          label="Email" 
          name="email" 
          register={register} 
          error={errors.email?.message as string} 
          type="email"
          placeholder="contoh@email.com"
        />
        <PasswordInput 
          label="Password" 
          name="password" 
          register={register} 
          error={errors.password?.message as string}
          placeholder="••••••••"
        />
        <Textarea 
          label="Bio" 
          name="bio" 
          register={register} 
          placeholder="Ceritakan tentang diri Anda..."
        />
        <Select 
          label="Event" 
          name="event" 
          register={register} 
          error={errors.event?.message as string}
          options={[
            { label: "Workshop", value: "Workshop" },
            { label: "Seminar", value: "Seminar" },
            { label: "IT Competition", value: "IT Competition" }
          ]}
        />
        <Button 
          type="submit" 
          label="Daftar" 
          isLoading={isSubmitting} 
          variant="primary" 
        />
      </form>
    </div>
  );
}
