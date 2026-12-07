"use client";

import React, { useState } from "react";

export function AgeCalculator() {
  const todayStr = new Date().toISOString().split("T")[0];
  const [dob, setDob] = useState<string>("2003-08-15");
  const [asOfDate, setAsOfDate] = useState<string>(todayStr);

  const start = new Date(dob);
  const end = new Date(asOfDate);
  const isValid = !isNaN(start.getTime()) && !isNaN(end.getTime()) && end >= start;

  let years = 0;
  let months = 0;
  let days = 0;
  let totalDays = 0;
  let nextBirthdayDays = 0;

  if (isValid) {
    years = end.getFullYear() - start.getFullYear();
    months = end.getMonth() - start.getMonth();
    days = end.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    const nextBday = new Date(end.getFullYear(), start.getMonth(), start.getDate());
    if (nextBday < end) {
      nextBday.setFullYear(end.getFullYear() + 1);
    }
    nextBirthdayDays = Math.ceil((nextBday.getTime() - end.getTime()) / (1000 * 60 * 60 * 24));
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Date of Birth
          </label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Age as of Date (Exam / Portal Cutoff)
          </label>
          <input
            type="date"
            value={asOfDate}
            onChange={(e) => setAsOfDate(e.target.value)}
            className="w-full px-3.5 py-2.5 text-base font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {!isValid ? (
        <div className="p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
          Target date must be on or after the Date of Birth.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <p className="text-3xl font-extrabold text-slate-900">{years}</p>
              <p className="text-xs font-semibold uppercase text-orange-800 mt-1">Years</p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <p className="text-3xl font-extrabold text-slate-900">{months}</p>
              <p className="text-xs font-semibold uppercase text-orange-800 mt-1">Months</p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <p className="text-3xl font-extrabold text-slate-900">{days}</p>
              <p className="text-xs font-semibold uppercase text-orange-800 mt-1">Days</p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex justify-between text-sm">
            <div>
              <p className="text-slate-500">Total Days Lived</p>
              <p className="font-bold text-slate-900">{totalDays.toLocaleString("en-IN")} days</p>
            </div>
            <div className="text-right">
              <p className="text-slate-500">Next Birthday In</p>
              <p className="font-bold text-orange-600">
                {nextBirthdayDays === 0 ? "Today!" : `${nextBirthdayDays} days`}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}