import { Pie } from '@ant-design/plots';
import { isEqual } from 'lodash';
import  { memo } from 'react';
import type {  PieData } from './types';

interface HogwartzPieProps {
  data: PieData[];
  onReady?: (params: any) => void;
}

const HogwartzPie = memo<HogwartzPieProps>(
  ({ data, onReady }) => {
    const config = {
      data,
      angleField: 'value',
      colorField: 'type',
      tooltip: {
        items: [
          (_: any, index: number, data: any[], column: any) => ({
            value: column.y.value[index],
            house: data[index].type,
            characters: data[index].characters,
          }),
        ],
      },
      interaction: {
        tooltip: {
          render: (_event: any, { items }: any) => {
            if (!items?.length) return '';
            return `<div>
              <h3 style="padding:0;margin:0">${items[0].house} ${items[0].value}</h3>
              <ul>${items[0].characters
                .map((d: any) => `<li><span>${d.name}</span> ${d.dateOfBirth}</li>`)
                .slice(0, 20)
                .join('')}</ul>
            </div>`;
          },
        },
      },
      label: {
        text: 'value',
        position: 'outside',
      },
      onReady,
    };
    return <Pie {...config} />;
  },
  (prev, next) => isEqual(prev.data, next.data)
);

export default HogwartzPie;
