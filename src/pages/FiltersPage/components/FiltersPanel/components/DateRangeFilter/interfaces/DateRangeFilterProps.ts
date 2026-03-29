export interface DateRangeFilterProps {
  label: string;
  fromValue: string | null;
  toValue: string | null;
  onFromChange: (value: string | null) => void;
  onToChange: (value: string | null) => void;
}
