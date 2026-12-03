/** Singleton — single (one) shared instance for the whole app. */
public class SingletonDemo {

    /* ========== WITHOUT SINGLETON PATTERN ==========
     * Anyone can call "new" and get different objects.
     */
    static class AppConfigWithoutSingleton {
        private String theme = "dark";

        String getTheme() {
            return theme;
        }

        void setTheme(String theme) {
            this.theme = theme;
        }
    }

    /* ========== WITH SINGLETON PATTERN ==========
     * "Single" + "-ton" (one thing): only one instance exists.
     */
    static class AppConfigSingleton {
        private static AppConfigSingleton instance;

        private String theme = "dark";

        private AppConfigSingleton() {
            System.out.println("AppConfigSingleton created (once).");
        }

        static AppConfigSingleton getInstance() {
            if (instance == null) {
                instance = new AppConfigSingleton();
            }
            return instance;
        }

        String getTheme() {
            return theme;
        }

        void setTheme(String theme) {
            this.theme = theme;
        }
    }

    public static void main(String[] args) {
        System.out.println("--- WITHOUT Singleton pattern ---");
        AppConfigWithoutSingleton a = new AppConfigWithoutSingleton();
        AppConfigWithoutSingleton b = new AppConfigWithoutSingleton();
        a.setTheme("light");
        System.out.println("Same object? " + (a == b));
        System.out.println("b.theme still: " + b.getTheme() + " (separate copy)");

        System.out.println("\n--- WITH Singleton pattern ---");
        AppConfigSingleton x = AppConfigSingleton.getInstance();
        AppConfigSingleton y = AppConfigSingleton.getInstance();
        x.setTheme("light");
        System.out.println("Same object? " + (x == y));
        System.out.println("y.theme now: " + y.getTheme() + " (shared)");
    }
}