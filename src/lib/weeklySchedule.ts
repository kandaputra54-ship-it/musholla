// src/lib/weeklySchedule.ts

export interface ImamSchedule {
  utama: string;
  badal: string;
  muadzin: string;
}

export interface FridaySchedule {
  khatib: string;
  imam: string;
  muadzin: string;
 
}

export interface DaySchedule {
  subuh: ImamSchedule;
  dzuhur?: ImamSchedule; // Optional karena hari Jumat pakai jadwal khusus
  jumat?: FridaySchedule; // Khusus untuk jadwal shalat Jumat
  ashar: ImamSchedule;
  maghrib: ImamSchedule;
  isya: ImamSchedule;
}

export const weeklySchedule: Record<string, DaySchedule> = {
  Senin: {
    subuh: { utama: "Warta", badal: "Sulchan Hadi", muadzin: "Warta" },
    dzuhur: { utama: "Warta", badal: "Sulchan Hadi", muadzin: "Warta" },
    ashar: { utama: "Sulchan Hadi", badal: "Warta", muadzin: "Warta" },
    maghrib: { utama: "Warta", badal: "Azan Saleh", muadzin: "Warta" },
    isya: { utama: "Warta", badal: "Azan Saleh", muadzin: "Warta" }
  },
  Selasa: {
    subuh: { utama: "Tedi Koswara", badal: "Warta", muadzin: "Warta" },
    dzuhur: { utama: "Warta", badal: "Sulchan", muadzin: "Warta" },
    ashar: { utama: "Sulchan", badal: "Warta", muadzin: "Warta" },
    maghrib: { utama: "Warta", badal: "Warta", muadzin: "Warta" },
    isya: { utama: "Tedi Koswara", badal: "Warta", muadzin: "Warta" }
  },
  Rabu: {
    subuh: { utama: "Syakir Abdullah", badal: "Sulchan Hadi", muadzin: "Warta" },
    dzuhur: { utama: "Warta", badal: "Sulchan Hadi", muadzin: "Warta" },
    ashar: { utama: "Warta", badal: "Sulchan Hadi", muadzin: "Warta" },
    maghrib: { utama: "Syakir Abdullah", badal: "Warta", muadzin: "Warta" },
    isya: { utama: "Syakir Abdullah", badal: "Warta", muadzin: "Warta" }
  },
  Kamis: {
    subuh: { utama: "Kanda Putra", badal: "Warta", muadzin: "Warta" },
    dzuhur: { utama: "Warta", badal: "Sulchan Hadi", muadzin: "Warta" },
    ashar: { utama: "Sulchan Hadi", badal: "Warta", muadzin: "Warta" },
    maghrib: { utama: "Warta ", badal: "Tedi Koswara", muadzin: "Warta" },
    isya: { utama: "Warta ", badal: "Tedi Koswara", muadzin: "Warta" }
  },
  Jumat: {
    subuh: { utama: "Warta", badal: "Warta", muadzin: "Warta" },
    dzuhur: { utama: "Sulchan Hadi", badal: "IMAM", muadzin: "Muadzin Jumat" },
    ashar: { utama: "Warta", badal: "Warta", muadzin: "Warta" },
    maghrib: { utama: "Kanda Putra", badal: "Warta", muadzin: "Warta" },
    isya: { utama: "Kanda Putra", badal: "Warta", muadzin: "Warta" }
  },
  Sabtu: {
    subuh: { utama: "Sulchan Hadi", badal: "Warta", muadzin: "Warta" },
    dzuhur: { utama: "Warta", badal: "Warta", muadzin: "Warta" },
    ashar: { utama: "Warta", badal: "Warta", muadzin: "Warta" },
    maghrib: { utama: "Warta", badal: "Warta", muadzin: "Warta" },
    isya: { utama: "Azan Saleh", badal: "Warta", muadzin: "Warta" }
  },
  Minggu: {
    subuh: { utama: "Kanda Putra", badal: "Syamsudin", muadzin: "Warta" },
    dzuhur: { utama: "Sulchan Hadi", badal: "Warta", muadzin: "Warta" },
    ashar: { utama: "Sulchan Hadi", badal: "Warta", muadzin: "Warta" },
    maghrib: { utama: "Kanda Putra", badal: "Warta", muadzin: "Warta" },
    isya: { utama: "Galuh Yogaswara", badal: "Tedi Koswara", muadzin: "Warta" }
  }
};