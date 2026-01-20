import { Injectable } from '@nestjs/common';

export interface DecodedAccount {
  consumerUnitCode: string;
  tariffGroup: string;
  distributor: string;
  monthlyKwh: number;
}

@Injectable()
export class EnergyAccountDecoder {
  // Se existir uma API interna real, você pode adaptar aqui.
  async decode(originalCode: string): Promise<DecodedAccount> {
    const url = process.env.INTERNAL_DECODER_URL;
    if (url && url.trim().length > 0) {
      // implementação mínima: POST {code} => {consumerUnitCode, tariffGroup, distributor, monthlyKwh}
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: originalCode }),
      });
      if (!res.ok) {
        throw new Error(`Decoder API error: ${res.status}`);
      }
      const data = (await res.json()) as Partial<DecodedAccount>;
      if (!data.consumerUnitCode) {
        throw new Error('Decoder API returned invalid payload');
      }
      return {
        consumerUnitCode: String(data.consumerUnitCode),
        tariffGroup: String(data.tariffGroup || 'B'),
        distributor: String(data.distributor || 'UNKNOWN'),
        monthlyKwh: Number(data.monthlyKwh || 0),
      };
    }

    // fallback: decoder mock determinístico
    const digits = (originalCode.match(/\d/g) || []).join('');
    const base = digits.padStart(10, '0').slice(-10);
    const first = Number(base[0] || 0);
    const sum = base.split('').reduce((acc, d) => acc + Number(d), 0);

    const tariffGroup = first % 2 === 0 ? 'B' : 'A';
    const distributor = ['ENEL', 'CPFL', 'EDP', 'LIGHT', 'CEMIG'][sum % 5];
    const monthlyKwh = 100 + (sum * 17) % 900; // 100..999

    return {
      consumerUnitCode: base,
      tariffGroup,
      distributor,
      monthlyKwh,
    };
  }
}
