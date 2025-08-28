import { Button, DatePicker, ConfigProvider } from 'antd';
import React, { useState, useEffect, useCallback } from 'react';
import ruRU from 'antd/locale/ru_RU';
import dayjs, { Dayjs } from 'dayjs';
import type { Character, PieData } from './types';
import HogwartzPie from './HogwartzPie';

const { RangePicker } = DatePicker;

const HogwartsPieWithFilter: React.FC<{ characters: Character[] }> = ({ characters }) => {
  const [range, setRange] = useState<[Dayjs?, Dayjs?]>([]);
  const [rangeApplied, setRangeApplied] = useState<[Dayjs?, Dayjs?]>([]);
  const [data, setData] = useState<PieData[]>([]);

  const processData = useCallback(() => {
    let filtered = characters;
    if (rangeApplied && (rangeApplied[0] || rangeApplied[1])) {
      filtered = filtered.filter((character) => {
        const birthday = dayjs(character.dateOfBirth, 'DD-MM-YYYY');
        let valid = birthday.isValid();
        if (valid && rangeApplied[0]) {
          valid = birthday.isAfter(rangeApplied[0]) || birthday.isSame(rangeApplied[0]);
        }
        if (valid && rangeApplied[1]) {
          valid = birthday.isBefore(rangeApplied[1]) || birthday.isSame(rangeApplied[1]);
        }
        return valid;
      });
    }

    let minDate: Dayjs | undefined;
    let maxDate: Dayjs | undefined;
    const grouped = filtered.reduce<Record<string, Character[]>>((acc, character) => {
      const house = character.house || 'undefined';
      if (!acc[house]) acc[house] = [];
      acc[house].push(character);

      const birthday = dayjs(character.dateOfBirth, 'DD-MM-YYYY');
      if (birthday.isValid()) {
        if (!minDate || birthday.isBefore(minDate)) minDate = birthday;
        if (!maxDate || birthday.isAfter(maxDate)) maxDate = birthday;
      }
      return acc;
    }, {});

    setRange([minDate, maxDate]);

    const pieData: PieData[] = Object.entries(grouped).map(([type, chars]) => ({
      type,
      value: chars.length,
      characters: chars.map((e) => ({ name: e.name, dateOfBirth: e.dateOfBirth })),
    }));
    setData(pieData);
  }, [characters, rangeApplied]);

  useEffect(() => {
    processData();
  }, [characters]);

  return (
    <ConfigProvider locale={ruRU}>
      <RangePicker
        minDate={range[0]}
        maxDate={range[1]}
        onChange={(date) => setRangeApplied(date as [Dayjs?, Dayjs?])}
        allowEmpty={[true, true]}
      />
      <Button onClick={processData}>Подтвердить</Button>
      <HogwartzPie data={data} onReady={() => {}} />
    </ConfigProvider>
  );
};

export default HogwartsPieWithFilter;