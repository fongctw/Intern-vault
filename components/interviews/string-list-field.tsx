'use client';

import { useWatch } from 'react-hook-form';

type StringArrayName =
  | 'responsibilityItems'
  | 'topicMentions'
  | 'benefitsMentioned'
  | 'redFlags';

interface StringListFieldProps {
  control: any;
  setValue: any;
  name: StringArrayName;
  label: string;
  placeholder: string;
}

export function StringListField({
  control,
  setValue,
  name,
  label,
  placeholder,
}: StringListFieldProps) {
  const values = useWatch({ control, name }) || [];

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      <p className="mt-1 text-sm text-slate-500">Enter one value per line.</p>

      <textarea
        className="input mt-4 min-h-36"
        placeholder={`${placeholder}\n${placeholder}`}
        value={values.join('\n')}
        onChange={(event) =>
          setValue(
            name,
            event.target.value
              .split('\n')
              .map((item) => item.trim())
              .filter(Boolean),
            { shouldValidate: true }
          )
        }
      />
    </div>
  );
}
