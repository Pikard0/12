import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { usePlannerStore } from '@/features/planner-state/model/usePlannerStore';
import { Button } from '@/shared/ui/Button/Button';
import './ShoppingItemForm.scss';

const shoppingItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Введіть назву продукту (мінімум 2 символи)')
    .max(60, 'Максимум 60 символів'),
  measure: z.string().trim().max(30, 'Максимум 30 символів').optional(),
});

type ShoppingFormValues = z.infer<typeof shoppingItemSchema>;

export function ShoppingItemForm() {
  const addShoppingItem = usePlannerStore((state) => state.addShoppingItem);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ShoppingFormValues>({
    resolver: zodResolver(shoppingItemSchema),
    defaultValues: {
      name: '',
      measure: '',
    },
  });

  const onSubmit = (values: ShoppingFormValues) => {
    addShoppingItem(values.name, values.measure ?? '');
    reset();
  };

  return (
    <form className="shopping-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="shopping-form__fields">
        <div className="shopping-form__field">
          <input
            type="text"
            className="shopping-form__input"
            placeholder="Назва продукту (напр. Оливкова олія)..."
            aria-label="Назва продукту"
            {...register('name')}
          />
          {errors.name && <p className="shopping-form__error">{errors.name.message}</p>}
        </div>

        <div className="shopping-form__field shopping-form__field--measure">
          <input
            type="text"
            className="shopping-form__input"
            placeholder="Кількість (напр. 500 мл)"
            aria-label="Кількість"
            {...register('measure')}
          />
          {errors.measure && (
            <p className="shopping-form__error">{errors.measure.message}</p>
          )}
        </div>
      </div>

      <Button type="submit" variant="primary" size="md" leftIcon={<Plus size={16} />}>
        Додати
      </Button>
    </form>
  );
}
