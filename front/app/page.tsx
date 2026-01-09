import HolidayCalendar from "@/components/HolidayCalendar";
import { fetchBoeHolidays } from "@/lib/boe";
import { convertISO } from "@/lib/convert-iso";

export default async function Home() {
  let holidays: string[] = [];
  let dates;

  try {
    holidays = await fetchBoeHolidays();
    dates = convertISO(holidays);
  } catch (err) {
    console.error("Failed to fetch holidays:", err);
  }

  return (
    <main className="container mx-auto sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-semibold">Mi Puente</h1>
      <p className="text-muted-foreground">
        Para los que son como yo y no saben como coger el puente
      </p>
      <div className="max-w-1/3">
        <HolidayCalendar dates={dates} />
      </div>
    </main>
  );
}
