import { zodResolver } from '@hookform/resolvers/zod';
import { PlusCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useCreateCustomRecipeMutation } from '@/entities/recipe/api/recipeQueries';
import { usePlannerStore } from '@/features/planner-state/model/usePlannerStore';
import { Button } from '@/shared/ui/Button/Button';
import './CustomRecipeForm.scss';

const customRecipeSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Назва повинна містити щонайменше 3 символи')
    .max(80, 'Максимум 80 символів'),
  category: z.string().trim().min(1, 'Оберіть категорію'),
  prepMinutes: z.coerce
    .number({ message: 'Вкажіть число хвилин' })
    .int('Має бути ціле число')
    .min(1, 'Мінімум 1 хвилина')
    .max(600, 'Максимум 600 хвилин'),
  servings: z.coerce
    .number({ message: 'Вкажіть кількість порцій' })
    .int('Має бути ціле число')
    .min(1, 'Мінімум 1 порція')
    .max(20, 'Максимум 20 порцій'),
  ingredientsText: z
    .string()
    .trim()
    .min(5, 'Додайте хоча б один інгредієнт'),
  instructions: z
    .string()
    .trim()
    .min(10, 'Опишіть кроки приготування (мінімум 10 символів)'),
});

type CustomRecipeFormValues = z.infer<typeof customRecipeSchema>;
type CustomRecipeFormInput = z.input<typeof customRecipeSchema>;

const CATEGORY_OPTIONS = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Dessert',
  'Vegetarian',
  'Salad',
  'Soup',
];

export function CustomRecipeForm() {
  const createMutation = useCreateCustomRecipeMutation();
  const addToast = usePlannerStore((state) => state.addToast);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomRecipeFormInput, unknown, CustomRecipeFormValues>({
    resolver: zodResolver(customRecipeSchema),
    defaultValues: {
      title: '',
      category: 'Dinner',
      prepMinutes: 30,
      servings: 2,
      ingredientsText: '',
      instructions: '',
    },
  });

  const onSubmit = async (values: CustomRecipeFormValues) => {
    try {
      await createMutation.mutateAsync(values);
      addToast(`Власний рецепт «${values.title}» збережено!`, 'success');
      reset();
    } catch (err) {
      addToast(
        err instanceof Error ? err.message : 'Не вдалося зберегти рецепт',
        'error'
      );
    }
  };

  return (
    <form className="custom-recipe-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3 className="custom-recipe-form__title">Додати власний рецепт</h3>

      <div className="custom-recipe-form__field">
        <label htmlFor="custom-title" className="custom-recipe-form__label">
          Назва страви *
        </label>
        <input
          id="custom-title"
          type="text"
          className="custom-recipe-form__control"
          placeholder="Напр. Сирники з родзинками"
          {...register('title')}
        />
        {errors.title && (
          <p className="custom-recipe-form__error">{errors.title.message}</p>
        )}
      </div>

      <div className="custom-recipe-form__row">
        <div className="custom-recipe-form__field">
          <label htmlFor="custom-category" className="custom-recipe-form__label">
            Категорія *
          </label>
          <select
            id="custom-category"
            className="custom-recipe-form__control"
            {...register('category')}
          >
            {CATEGORY_OPTIONS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="custom-recipe-form__error">{errors.category.message}</p>
          )}
        </div>

        <div className="custom-recipe-form__field">
          <label htmlFor="custom-prep" className="custom-recipe-form__label">
            Час (хв) *
          </label>
          <input
            id="custom-prep"
            type="number"
            min={1}
            className="custom-recipe-form__control"
            {...register('prepMinutes')}
          />
          {errors.prepMinutes && (
            <p className="custom-recipe-form__error">{errors.prepMinutes.message}</p>
          )}
        </div>

        <div className="custom-recipe-form__field">
          <label htmlFor="custom-servings" className="custom-recipe-form__label">
            Порцій *
          </label>
          <input
            id="custom-servings"
            type="number"
            min={1}
            className="custom-recipe-form__control"
            {...register('servings')}
          />
          {errors.servings && (
            <p className="custom-recipe-form__error">{errors.servings.message}</p>
          )}
        </div>
      </div>

      <div className="custom-recipe-form__field">
        <label htmlFor="custom-ingredients" className="custom-recipe-form__label">
          Інгредієнти *
        </label>
        <textarea
          id="custom-ingredients"
          rows={3}
          className="custom-recipe-form__textarea"
          placeholder="Сир кисломолочний — 300 г&#10;Яйце — 1 шт.&#10;Борошно — 2 ст.л."
          {...register('ingredientsText')}
        />
        {errors.ingredientsText && (
          <p className="custom-recipe-form__error">{errors.ingredientsText.message}</p>
        )}
      </div>

      <div className="custom-recipe-form__field">
        <label htmlFor="custom-instructions" className="custom-recipe-form__label">
          Інструкція приготування *
        </label>
        <textarea
          id="custom-instructions"
          rows={3}
          className="custom-recipe-form__textarea"
          placeholder="Змішайте всі інгредієнти, сформуйте сирники та обсмажте до золотистої скоринки..."
          {...register('instructions')}
        />
        {errors.instructions && (
          <p className="custom-recipe-form__error">{errors.instructions.message}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        isLoading={createMutation.isPending}
        leftIcon={<PlusCircle size={17} />}
      >
        {createMutation.isPending ? 'Збереження...' : 'Зберегти рецепт'}
      </Button>
    </form>
  );
}
