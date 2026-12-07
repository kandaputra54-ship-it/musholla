"use client";

import { useState, useEffect, useRef, useMemo, memo } from 'react';
import { El_Messiri } from 'next/font/google';
import { getPrayerTimes } from '@/lib/prayerTimes';
import { weeklySchedule } from '@/lib/weeklySchedule';
import { isAfter } from 'date-fns';

// Komponen (MarqueeFooter dihapus agar GPU & CPU TV lebih ringan)
import { BackgroundGradient } from '@/components/BackgroundGradient';
import { Header } from '@/components/Header';
import { PrayerCard } from '@/components/PrayerCard';
import { AdzanOverlay } from '@/components/AdzanOverlay';
import { IqomahOverlay } from '@/components/IqomahOverlay';
import { ImamOverlay } from '@/components/ImamOverlay';
import { KajianView } from '@/components/KajianView';

const elMessiri = El_Messiri({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-el-messiri',
});

type ActiveState =
  | { type: 'ADZAN'; data: { image: string; label: string } }
  | { type: 'IQOMAH'; data: { label: string; duration: number; utama: string; badal: string; isFriday: boolean } }
  | { type: 'IMAM'; data: { label: string; utama: string; badal: string; isFriday: boolean } }
  | { type: 'PRAYER_MAIN' }
  | { type: 'KAJIAN_MAIN' };

const DURASI_ADZAN = 225 * 1000;
const DURASI_INFO_IMAM = 15 * 1000;
const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const ClockDrivenContent = memo(() => {
  const [now, setNow] = useState(() => new Date());
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastPlayedAudio = useRef<string | null>(null);

  const dateKey = now.toDateString();
  const prayerTimes = useMemo(() => getPrayerTimes(now), [dateKey]);
  const dayIndex = now.getDay();
  const dayName = DAY_NAMES[dayIndex];
  const todayData: any = weeklySchedule[dayName] || {};

  useEffect(() => {
    const audio = new Audio('/sounds/beep.mp3');
    audio.preload = 'auto';
    audioRef.current = audio;

    let frameId: number;
    let lastSecond = Math.floor(Date.now() / 1000);

    const tick = () => {
      const currentMs = Date.now();
      const currentSecond = Math.floor(currentMs / 1000);

      if (currentSecond !== lastSecond) {
        lastSecond = currentSecond;
        setNow(new Date(currentMs));
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      audioRef.current = null;
    };
  }, []);

  const getActiveView = (): ActiveState => {
    const currentTime = now.getTime();
    const schedules = [
      { label: 'Subuh', time: prayerTimes.Subuh, img: '/subuh.png', iqomah: 14 },
      { label: 'Dzuhur', time: prayerTimes.Dzuhur, img: '/dzuhur.png', iqomah: 13 },
      { label: 'Ashar', time: prayerTimes.Ashar, img: '/ashar.png', iqomah: 10 },
      { label: 'Maghrib', time: prayerTimes.Maghrib, img: '/maghrib.png', iqomah: 10 },
      { label: 'Isya', time: prayerTimes.Isya, img: '/isya.png', iqomah: 10 },
    ];

    for (const s of schedules) {
      const pTime = s.time.getTime();
      const endAdzan = pTime + DURASI_ADZAN;
      const endIqomah = endAdzan + s.iqomah * 60 * 1000;
      const endImam = endIqomah + DURASI_INFO_IMAM;

      if (currentTime >= pTime && currentTime < endAdzan) {
        if (audioEnabled && lastPlayedAudio.current !== s.label) {
          audioRef.current?.play().catch(() => {});
          lastPlayedAudio.current = s.label;
        }
        return { type: 'ADZAN', data: { image: s.img, label: s.label } };
      }

      const info = todayData[s.label.toLowerCase()] || {};
      const isFridayDzuhur = dayIndex === 5 && s.label === 'Dzuhur';

      if (currentTime >= endAdzan && currentTime < endIqomah) {
        const remainingSeconds = Math.max(0, Math.floor((endIqomah - currentTime) / 1000));
        return {
          type: 'IQOMAH',
          data: {
            label: isFridayDzuhur ? 'Jumat' : s.label,
            duration: remainingSeconds,
            utama: info?.utama ?? 'Imam Terjadwal',
            badal: info?.badal ?? '-',
            isFriday: isFridayDzuhur,
          },
        };
      }

      if (currentTime >= endIqomah && currentTime < endImam) {
        return {
          type: 'IMAM',
          data: {
            label: isFridayDzuhur ? 'Jumat' : s.label,
            utama: info?.utama ?? 'Imam Terjadwal',
            badal: info?.badal ?? '-',
            isFriday: isFridayDzuhur,
          },
        };
      }
    }

    // ROTASI 1 MENIT (Jadwal Shalat <-> Jadwal Kajian)
    const totalSeconds = Math.floor(currentTime / 1000);
    const rotationIndex = Math.floor(totalSeconds / 60) % 2;

    if (rotationIndex === 0) return { type: 'PRAYER_MAIN' };
    return { type: 'KAJIAN_MAIN' };
  };

  const activeState = getActiveView();

  const unlockAudio = () => {
    if (!audioEnabled) {
      setAudioEnabled(true);
      audioRef.current
        ?.play()
        .then(() => {
          audioRef.current?.pause();
        })
        .catch(() => {});
    }
  };

  const renderOverlay = () => {
    switch (activeState.type) {
      case 'ADZAN':
        return <AdzanOverlay isVisible imagePath={activeState.data.image} />;
      case 'IQOMAH':
        return (
          <IqomahOverlay
            isVisible
            durationSeconds={activeState.data.duration}
            prayerLabel={activeState.data.label}
            utama={activeState.data.utama}
            badal={activeState.data.badal}
            isFriday={activeState.data.isFriday}
          />
        );
      case 'IMAM':
        return (
          <ImamOverlay
            isVisible
            prayerLabel={activeState.data.label}
            utama={activeState.data.utama}
            badal={activeState.data.badal}
            isFriday={activeState.data.isFriday}
          />
        );
      default:
        return null;
    }
  };

  const displaySchedules = useMemo(
    () => [
      { label: 'Subuh', time: prayerTimes.Subuh, ...todayData?.subuh },
      { label: 'Syuruq', time: prayerTimes.Terbit },
      { label: 'Dzuhur', time: prayerTimes.Dzuhur, ...todayData?.dzuhur },
      { label: 'Ashar', time: prayerTimes.Ashar, ...todayData?.ashar },
      { label: 'Maghrib', time: prayerTimes.Maghrib, ...todayData?.maghrib },
      { label: 'Isya', time: prayerTimes.Isya, ...todayData?.isya },
    ],
    [prayerTimes, todayData]
  );

  const nextPrayer = displaySchedules.find((p: any) => isAfter(p.time, now));

  return (
    <div onClick={unlockAudio} className="contents">
      {renderOverlay()}

      <div className="relative z-10 flex flex-col h-full justify-between">
        <Header now={now} />

        {/* LOGIKA RENDERING UTAMA (Tanpa animasi CSS berat) */}
        {activeState.type === 'KAJIAN_MAIN' ? (
          <KajianView />
        ) : (
          <div className="grid grid-cols-6 gap-5 my-auto">
            {displaySchedules.map((item: any) => (
              <PrayerCard
                key={item.label}
                label={item.label}
                time={item.time}
                currentTime={now}
                isUpcoming={nextPrayer?.label === item.label}
                utama={item.utama}
              />
            ))}
          </div>
        )}
      </div>

      {/* Audio Status Indicator (Tanpa backdrop-blur & animate-pulse) */}
      <div className="fixed bottom-4 right-6 z-[200] flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-white/10 opacity-30">
        <div className={`w-1.5 h-1.5 rounded-full ${audioEnabled ? 'bg-green-500' : 'bg-red-500'}`} />
        <span className="text-[10px] font-bold uppercase tracking-tighter">
          {audioEnabled ? 'Sound On' : 'Click Screen to Unlock Sound'}
        </span>
      </div>
    </div>
  );
});

ClockDrivenContent.displayName = 'ClockDrivenContent';

export default function Home() {
  return (
    <main
      className={`${elMessiri.variable} font-[family-name:var(--font-el-messiri)] h-screen w-full flex flex-col justify-between p-10 select-none overflow-hidden text-white relative bg-[#1a204d]`}
    >
      <BackgroundGradient />
      <ClockDrivenContent />
    </main>
  );
}