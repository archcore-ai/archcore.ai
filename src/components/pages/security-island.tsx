import { LocaleProvider } from "@/hooks/use-locale";
import { SecurityPage } from "./security";

export default function PageIsland() {
  return (
    <LocaleProvider>
      <SecurityPage />
    </LocaleProvider>
  );
}
