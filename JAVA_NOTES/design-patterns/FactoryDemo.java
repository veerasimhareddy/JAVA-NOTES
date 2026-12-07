/** Factory — creation logic in one place; caller asks, factory builds. */
public class FactoryDemo {

    interface Notification {
        void send(String message);
    }

    static class EmailNotification implements Notification {
        public void send(String message) {
            System.out.println("EMAIL: " + message);
        }
    }

    static class SmsNotification implements Notification {
        public void send(String message) {
            System.out.println("SMS: " + message);
        }
    }

    /* ========== WITHOUT FACTORY PATTERN ==========
     * Every caller picks concrete classes and repeats if/else.
     */
    static void checkoutWithoutFactory(String channel, String message) {
        if ("email".equalsIgnoreCase(channel)) {
            new EmailNotification().send(message);
        } else if ("sms".equalsIgnoreCase(channel)) {
            new SmsNotification().send(message);
        } else {
            throw new IllegalArgumentException("Unknown channel: " + channel);
        }
    }

    /* ========== WITH FACTORY PATTERN ==========
     * Like a factory floor: request by type; one class manufactures the product.
     */
    static class NotificationFactory {
        static Notification create(String channel) {
            return switch (channel.toLowerCase()) {
                case "email" -> new EmailNotification();
                case "sms" -> new SmsNotification();
                default -> throw new IllegalArgumentException("Unknown channel: " + channel);
            };
        }
    }

    static void checkoutWithFactory(String channel, String message) {
        Notification notifier = NotificationFactory.create(channel);
        notifier.send(message);
    }

    public static void main(String[] args) {
        System.out.println("--- WITHOUT Factory pattern ---");
        checkoutWithoutFactory("email", "Your order shipped.");
        checkoutWithoutFactory("sms", "OTP: 482910");

        System.out.println("\n--- WITH Factory pattern ---");
        checkoutWithFactory("email", "Your order shipped.");
        checkoutWithFactory("sms", "OTP: 482910");
    }
}