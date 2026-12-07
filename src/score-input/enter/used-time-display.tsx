import * as React from "react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { endTimeSelector, startTimeSelector } from "../selectors/time";
import { useAppSelector } from "../../hooks";
import Typography from "@mui/material/Typography";

function msToTime(milliseconds: number) {
  // Get hours from milliseconds
  const hours = milliseconds / (1000 * 60 * 60);
  const absoluteHours = Math.floor(hours);
  const h = absoluteHours > 9 ? absoluteHours : `0${absoluteHours}`;

  // Get remainder from hours and convert to minutes
  const minutes = (hours - absoluteHours) * 60;
  const absoluteMinutes = Math.floor(minutes);
  const m = absoluteMinutes > 9 ? absoluteMinutes : `0${absoluteMinutes}`;

  // Get remainder from minutes and convert to seconds
  const seconds = (minutes - absoluteMinutes) * 60;
  const absoluteSeconds = Math.floor(seconds);
  const s = absoluteSeconds > 9 ? absoluteSeconds : `0${absoluteSeconds}`;

  return `${h}:${m}:${s}`;
}

export function UsedTimeDisplay() {
  const { t } = useTranslation();
  const startTime = useAppSelector(startTimeSelector);
  const endTime = useAppSelector(endTimeSelector);
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    const calcTime = () => {
      if (!startTime) {
        // Not started
        return "00:00:00";
      }
      const largerTime = endTime ? endTime : new Date();
      return msToTime(largerTime.getTime() - startTime.getTime());
    };
    const timerID = window.setInterval(() => setTime(calcTime()), 1000);
    setTime(calcTime());
    return () => window.clearInterval(timerID);
  }, [startTime, endTime]);

  return (
    <Typography variant="body1" gutterBottom align="right">
      {t("Time: {{time}}", { time })}
    </Typography>
  );
}
