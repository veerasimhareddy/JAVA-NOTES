import java.util.ArrayList;
import java.util.List;

/** Observer — watchers get updates when the subject changes. */
public class ObserverDemo {

    interface Observer {
        void update(String news);
    }

    static class NewsChannel implements Observer {
        private final String name;

        NewsChannel(String name) {
            this.name = name;
        }

        public void update(String news) {
            System.out.println(name + " received: " + news);
        }
    }

    /* ========== WITHOUT OBSERVER PATTERN ==========
     * Subject knows every listener class and calls them directly.
     */
    static class NewsAgencyWithoutObserver {
        private NewsChannel mobileApp;
        private NewsChannel tvTicker;

        void setListeners(NewsChannel mobileApp, NewsChannel tvTicker) {
            this.mobileApp = mobileApp;
            this.tvTicker = tvTicker;
        }

        void publish(String headline) {
            System.out.println("Agency publishing: " + headline);
            mobileApp.update(headline);
            tvTicker.update(headline);
            // Add email? Change this method again...
        }
    }

    /* ========== WITH OBSERVER PATTERN ==========
     * "Observe" = watch; list of observers notified from one publish().
     */
    static class NewsAgency {
        private final List<Observer> observers = new ArrayList<>();

        void subscribe(Observer o) {
            observers.add(o);
        }

        void publish(String headline) {
            System.out.println("Agency publishing: " + headline);
            for (Observer o : observers) {
                o.update(headline);
            }
        }
    }

    public static void main(String[] args) {
        NewsChannel mobile = new NewsChannel("Mobile App");
        NewsChannel tv = new NewsChannel("TV Ticker");

        System.out.println("--- WITHOUT Observer pattern ---");
        NewsAgencyWithoutObserver legacy = new NewsAgencyWithoutObserver();
        legacy.setListeners(mobile, tv);
        legacy.publish("Java 21 is an LTS release.");

        System.out.println("\n--- WITH Observer pattern ---");
        NewsAgency agency = new NewsAgency();
        agency.subscribe(new NewsChannel("Mobile App"));
        agency.subscribe(new NewsChannel("TV Ticker"));
        agency.publish("Java 21 is an LTS release.");
    }
}