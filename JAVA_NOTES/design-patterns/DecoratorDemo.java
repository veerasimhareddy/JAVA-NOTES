/** Decorator — decorate (wrap) objects to add features without huge subclasses. */
public class DecoratorDemo {

    interface Coffee {
        String description();

        double cost();
    }

    static class SimpleCoffee implements Coffee {
        public String description() {
            return "Coffee";
        }

        public double cost() {
            return 2.0;
        }
    }

    /* ========== WITHOUT DECORATOR PATTERN ==========
     * One subclass per combination (class explosion).
     */
    static class CoffeeWithMilkAndSugar implements Coffee {
        public String description() {
            return "Coffee, milk, sugar";
        }

        public double cost() {
            return 2.7;
        }
    }

    /* ========== WITH DECORATOR PATTERN ==========
     * Named "Decorator" because each wrapper decorates the inner drink.
     */
    abstract static class CoffeeDecorator implements Coffee {
        protected final Coffee wrapped;

        CoffeeDecorator(Coffee wrapped) {
            this.wrapped = wrapped;
        }

        public String description() {
            return wrapped.description();
        }

        public double cost() {
            return wrapped.cost();
        }
    }

    static class MilkDecorator extends CoffeeDecorator {
        MilkDecorator(Coffee wrapped) {
            super(wrapped);
        }

        public String description() {
            return wrapped.description() + ", milk";
        }

        public double cost() {
            return wrapped.cost() + 0.5;
        }
    }

    static class SugarDecorator extends CoffeeDecorator {
        SugarDecorator(Coffee wrapped) {
            super(wrapped);
        }

        public String description() {
            return wrapped.description() + ", sugar";
        }

        public double cost() {
            return wrapped.cost() + 0.2;
        }
    }

    public static void main(String[] args) {
        System.out.println("--- WITHOUT Decorator pattern ---");
        Coffee fixed = new CoffeeWithMilkAndSugar();
        System.out.println(fixed.description() + " = $" + fixed.cost());
        System.out.println("(Need milk-only? Another new subclass.)");

        System.out.println("\n--- WITH Decorator pattern ---");
        Coffee drink = new SimpleCoffee();
        drink = new MilkDecorator(drink);
        drink = new SugarDecorator(drink);
        System.out.println(drink.description() + " = $" + drink.cost());
    }
}