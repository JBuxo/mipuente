export function convertISO(dates: string[], year = 2025): Date[] {
  const months: Record<string, number> = {
    enero: 0,
    febrero: 1,
    marzo: 2,
    abril: 3,
    mayo: 4,
    junio: 5,
    julio: 6,
    agosto: 7,
    septiembre: 8,
    octubre: 9,
    noviembre: 10,
    diciembre: 11,
  };

  return dates
    .map((date) => {
      const match = date
        .toLowerCase()
        .match(/(\d{1,2}) de ([a-záéíóúñ]+)/);

      if (!match) return null;

      const day = Number(match[1]);
      const monthName = match[2];
      const month = months[monthName];

      if (month === undefined) return null;

      return new Date(year, month, day);
    })
    .filter((d): d is Date => d !== null);
}
