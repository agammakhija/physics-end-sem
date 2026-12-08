import React from 'react';
import { SimL1, SimL2, SimL3, SimL4 } from './UnitASims';
import { SimL5, SimL6, SimL7, SimL8, SimL9, SimL10 } from './UnitBSims';
import { SimL11_12 } from './UnitCSims';
import { SimL15, SimL15_16, SimL17, SimL18, SimL19 } from './UnitDSims1';
import { SimL20, SimL21, SimL22, SimL23, SimL27 } from './UnitDSims2';

export const SimulationView: React.FC<{ chapterId: string }> = ({ chapterId }) => {
  switch (chapterId) {
    case 'L1':
      return <SimL1 />;
    case 'L2':
      return <SimL2 />;
    case 'L3':
      return <SimL3 />;
    case 'L4':
      return <SimL4 />;
    case 'L5':
      return <SimL5 />;
    case 'L6':
      return <SimL6 />;
    case 'L7':
      return <SimL7 />;
    case 'L8':
      return <SimL8 />;
    case 'L9':
      return <SimL9 />;
    case 'L10':
      return <SimL10 />;
    case 'L11-12':
      return <SimL11_12 />;
    case 'L15':
      return <SimL15 />;
    case 'L15-16':
      return <SimL15_16 />;
    case 'L17':
      return <SimL17 />;
    case 'L18':
      return <SimL18 />;
    case 'L19':
      return <SimL19 />;
    case 'L20':
      return <SimL20 />;
    case 'L21':
      return <SimL21 />;
    case 'L22':
      return <SimL22 />;
    case 'L23':
      return <SimL23 />;
    case 'L27':
      return <SimL27 />;
    default:
      return null;
  }
};
