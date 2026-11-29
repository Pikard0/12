import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  DAYS_OF_WEEK,
  MEAL_SLOT_LABELS,
  usePlannerStore,
  type DayOfWeek,
  type MealSlot,
} from '@/features/planner-state/model/usePlannerStore';
import { Button } from '@/shared/ui/Button/Button';
import './AddToMealPlanForm.scss';

const mealPlanSchema = z.object({
  day: z.enum([
    'Понеділок',
    'Вівторок',
    'Середа',
    'Четвер',
    'П’ятниця',
    'Субота',
    'Неділя',
  ]),
  slot: z.enum(['breakfast', 'lunch', 'dinner']),
  note: z.string().max(120, 'Нотатка не повинна перевищувати 120 символів').optional(),
});

type MealPlanFormValues = z.infer<typeof mealPlanSchema>;

interface AddToMealPlanFormProps {
  recipeId: string;
  title: string;
  thumbnail: string;
}

export function AddToMealPlanForm({
  recipeId,
  title,
  thumbnail,
}: AddToMealPlanFormProps) {
  const addMealPlanEntry = usePlannerStore((state) => state.addMealPlanEntry);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MealPlanFormValues>({
    resolver: zodResolver(mealPlanSchema),
    defaultValues: {
      day: 'Понеділок',
      slot: 'dinner',
      note: '',
    },
  });

  const onSubmit = (values: MealPlanFormValues) => {
    addMealPlanEntry({
      day: values.day as DayOfWeek,
      slot: values.slot as MealSlot,
      recipeId,
      title,
      thumbnail,
      note: values.note?.trim() || undefined,
    });
    reset({ day: values.day, slot: values.slot, note: '' });
  };

  return (
    <form className="meal-plan-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3 className="meal-plan-form__title">Додати до плану харчування</h3>

      <div className="meal-plan-form__row">
        <div className="meal-plan-form__field">
          <label htmlFor="plan-day" className="meal-plan-form__label">
            День тижня
          </label>
          <select id="plan-day" className="meal-plan-form__control" {...register('day')}>
            {DAYS_OF_WEEK.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
          {errors.day && <p className="meal-plan-form__error">{errors.day.message}</p>}
        </div>

        <div className="meal-plan-form__field">
          <label htmlFor="plan-slot" className="meal-plan-form__label">
            Прийом їжі
          </label>
          <select id="plan-slot" className="meal-plan-form__control" {...register('slot')}>
            {Object.entries(MEAL_SLOT_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          {errors.slot && <p className="meal-plan-form__error">{errors.slot.message}</p>}
        </div>
      </div>

      <div className="meal-plan-form__field">
        <label htmlFor="plan-note" className="meal-plan-form__label">
          Нотатка (необов’язково)
        </label>
        <input
          id="plan-note"
          type="text"
          className="meal-plan-form__control"
          placeholder="Напр. подавати із зеленим салатом..."
          {...register('note')}
        />
        {errors.note && <p className="meal-plan-form__error">{errors.note.message}</p>}
      </div>

      <Button
        type="submit"
        variant="primary"
        isLoading={isSubmitting}
        leftIcon={<CalendarPlus size={17} />}
      >
        Запланувати страву
      </Button>
    </form>
  );
}
