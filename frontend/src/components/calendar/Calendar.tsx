import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import "./Calendar.css";

type CalendarProps = {
  onDateSelect?: (date: string) => void;
};

const Calendar = ({ onDateSelect }: CalendarProps) => {
  const handleDateClick = (arg: { dateStr: string }) => {
    onDateSelect?.(arg.dateStr);
  };

  return (
    <div className="calendar-minimal">
      <FullCalendar
        locale="ja"
        allDayText="終日"
        aspectRatio={1.2}
        plugins={[timeGridPlugin, dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        slotDuration="00:30:00"
        selectable={true}
        businessHours={{
          daysOfWeek: [1, 2, 3, 4, 5],
          startTime: "00:00",
          endTime: "24:00",
        }}
        weekends={true}
        titleFormat={{
          year: "numeric",
          month: "short",
        }}
        headerToolbar={{
          start: "title",
          center: "prev,next,today",
          end: "dayGridMonth,timeGridWeek",
        }}
        dateClick={handleDateClick}
      />
    </div>
  );
};

export default Calendar;
