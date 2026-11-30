import React, { useEffect, useRef, useState } from 'react';
import { ActivityCalendar } from 'react-activity-calendar';

interface DayActivity {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const GithubContributions = ({ githubStats }: { githubStats?: any }) => {
  const calendarData: DayActivity[] = Array.isArray(githubStats?.calendarData)
    ? githubStats.calendarData
    : [];

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hoveredDay, setHoveredDay] = useState<DayActivity | null>(null);

  useEffect(() => {
    const audio = new Audio('/grout.mp3');
    audio.preload = 'auto';
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const handleDayHover = (activity: DayActivity) => {
    setHoveredDay(activity);
    if (activity.count === 0 && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <div
      className="w-full flex flex-col items-start justify-center overflow-x-auto no-scrollbar"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {calendarData.length > 0 ? (
        <ActivityCalendar
          data={calendarData}
          blockSize={10}
          blockMargin={3}
          fontSize={11}
          theme={{
            light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
            dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
          }}
          colorScheme="dark"
          labels={{
            totalCount: hoveredDay
              ? `${hoveredDay.count} ${hoveredDay.count === 1 ? 'contribution' : 'contributions'} on ${hoveredDay.date}`
              : '{{count}} contributions in the last year',
          }}
          renderBlock={(block, activity) =>
            React.cloneElement(
              block,
              {
                onMouseEnter: () => handleDayHover(activity as DayActivity),
                onMouseLeave: () => setHoveredDay(null),
                style: { ...block.props.style, cursor: 'pointer' },
              },
              <title>
                {activity.count} {activity.count === 1 ? 'contribution' : 'contributions'} on {activity.date}
              </title>
            )
          }
        />
      ) : (
        <div className="text-zinc-400 text-sm py-4">No recent contributions data</div>
      )}
    </div>
  );
};

export default GithubContributions;
