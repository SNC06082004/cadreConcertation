import {
  Component,
  ChangeDetectionStrategy,
  ViewChild,
  TemplateRef,
  inject,
  OnInit,
} from '@angular/core';
import { WeekViewHour } from 'calendar-utils';
import { fr } from 'date-fns/locale';
import { French } from 'flatpickr/dist/l10n/fr.js';

import {
  startOfDay,
  endOfDay,
  subDays,
  addDays,
  endOfMonth,
  isSameDay,
  isSameMonth,
  addHours,
} from 'date-fns';
import { Subject } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {
  provideCalendar,
  CalendarEvent,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
  CalendarView,
  CalendarPreviousViewDirective,
  CalendarTodayDirective,
  CalendarNextViewDirective,
  CalendarMonthViewComponent,
  CalendarWeekViewComponent,
  CalendarDayViewComponent,
  CalendarDatePipe,
  DateAdapter,
} from 'angular-calendar';
import { EventColor } from 'calendar-utils';
import { FormsModule } from '@angular/forms';
import {
  FlatpickrDirective,
  provideFlatpickrDefaults,
} from 'angularx-flatpickr';
import { JsonPipe } from '@angular/common';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { colors } from '../utils/color';
import { ActivatedRoute } from '@angular/router';

const color: Record<string, EventColor> = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3',
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF',
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA',
  },
};

@Component({
  selector: 'mwl-demo-component',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      h3 {
        margin: 0 0 10px;
      }

      pre {
        background-color: #f5f5f5;
        padding: 15px;
      }

      /* Styles pour les tooltips */
      .cal-event {
        position: relative;
      }

      .cal-event:hover::after {
        content: attr(data-tooltip);
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        background-color: #333;
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        white-space: nowrap;
        z-index: 1000;
        font-size: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        margin-bottom: 5px;
      }

      .cal-event:hover::before {
        content: '';
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 5px solid transparent;
        border-top-color: #333;
        z-index: 1000;
        margin-bottom: -5px;
      }

      /* Styles spécifiques pour les événements colorés */
      .cal-event[data-color="red"]:hover::after {
        background-color: #ad2121;
      }

      .cal-event[data-color="red"]:hover::before {
        border-top-color: #ad2121;
      }

      .cal-event[data-color="yellow"]:hover::after {
        background-color: #e3bc08;
        color: black;
      }

      .cal-event[data-color="yellow"]:hover::before {
        border-top-color: #e3bc08;
      }

      .cal-event[data-color="blue"]:hover::after {
        background-color: #1e90ff;
      }

      .cal-event[data-color="blue"]:hover::before {
        border-top-color: #1e90ff;
      }
    `,
  ],
  templateUrl: './calendrier.html',
  styleUrl: './calendrier.css',
  imports: [
    CalendarPreviousViewDirective,
    CalendarTodayDirective,
    CalendarNextViewDirective,
    CalendarMonthViewComponent,
    CalendarWeekViewComponent,
    CalendarDayViewComponent,
    FormsModule,
    JsonPipe,
    CalendarDatePipe,
    FlatpickrDirective,
  ],
  providers: [
    provideFlatpickrDefaults(),
    provideCalendar({ provide: DateAdapter, useFactory: adapterFactory }),
  ]
})

export class Calendrier implements OnInit {
  event = {
    color: {
      primary: '#1e90ff',
      secondary: '#D1E8FF'
    }
  }
  protected flatpickrFrenchLocale = French;
  frenchLocale = French;
  locale: string = 'fr';
  weekStartsOn: number = 1;

  // Méthode permettant d'empêcher l'affichage du tableau dans consulter planning
  showEventEditor = true; // PAR DÉFAUT visible

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      // Si on vient du lien "Consulter le planning", cacher l'éditeur
      if (params['viewOnly'] === 'true') {
        this.showEventEditor = false;
      }
      // Sinon, laisser showEventEditor à true (par défaut)
    });

    // Ajouter les tooltips aux événements existants
    this.addTooltipsToEvents();
  }

  toggleEventEditor() {
    this.showEventEditor = !this.showEventEditor;
  }

  @ViewChild('modalContent', { static: true }) modalContent: TemplateRef<any> | undefined;

  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;
  viewDate: Date = new Date();

  modalData: {
    action: string;
    event: CalendarEvent;
  } | undefined;

  actions: CalendarEventAction[] = [
    {
      label: '<i class="fas fa-fw fa-pencil-alt"></i>',
      a11yLabel: 'Edit',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.handleEvent('Edited', event);
      },
    },
    {
      label: '<i class="fas fa-fw fa-trash-alt"></i>',
      a11yLabel: 'Delete',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.events = this.events.filter((iEvent) => iEvent !== event);
        this.handleEvent('Deleted', event);
      },
    },
  ];

  refresh = new Subject<void>();

  events: CalendarEvent[] = [
    {
      start: subDays(startOfDay(new Date()), 1),
      end: addDays(new Date(), 1),
      title: 'Événement de 3 jours',
      color: { ...colors['red'] },
      actions: this.actions,
      allDay: true,
      resizable: {
        beforeStart: true,
        afterEnd: true,
      },
      draggable: true,
      meta: {
        tooltip: 'Événement important - Rouge',
        colorType: 'red'
      },
    },
    {
      start: startOfDay(new Date()),
      title: 'Événement sans date de fin',
      color: { ...colors['yellow'] },
      actions: this.actions,
      meta: {
        tooltip: 'Attention - Événement en cours',
        colorType: 'yellow'
      },
    },
    {
      start: subDays(endOfMonth(new Date()), 3),
      end: addDays(endOfMonth(new Date()), 3),
      title: 'Événement long sur 2 mois',
      color: { ...colors['blue'] },
      allDay: true,
      meta: {
        tooltip: 'Projet à long terme',
        colorType: 'blue'
      },
    },
    {
      start: addHours(startOfDay(new Date()), 2),
      end: addHours(new Date(), 2),
      title: 'Événement déplaçable',
      color: { ...colors.yellow },
      actions: this.actions,
      resizable: {
        beforeStart: true,
        afterEnd: true,
      },
      draggable: true,
      meta: {
        tooltip: 'Réunion flexible - Jaune',
        colorType: 'yellow'
      },
    },
  ];

  activeDayIsOpen: boolean = true;
  private modal = inject(NgbModal);

  // Méthode pour ajouter les tooltips aux événements
  addTooltipsToEvents() {
    setTimeout(() => {
      const eventElements = document.querySelectorAll('.cal-event');
      eventElements.forEach((element: Element) => {
        const htmlElement = element as HTMLElement;
        // Trouver l'événement correspondant
        const eventTitle = htmlElement.textContent?.trim();
        const matchingEvent = this.events.find(event => 
          event.title === eventTitle
        );
        
        if (matchingEvent && matchingEvent.meta) {
          htmlElement.setAttribute('data-tooltip', matchingEvent.meta.tooltip);
          htmlElement.setAttribute('data-color', matchingEvent.meta.colorType);
        }
      });
    }, 100);
  }

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    if (isSameMonth(date, this.viewDate)) {
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
      this.viewDate = date;
    }
    // Réappliquer les tooltips après changement de vue
    this.addTooltipsToEvents();
  }

  eventTimesChanged({
    event,
    newStart,
    newEnd,
  }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map((iEvent) => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd,
        };
      }
      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
    // Réappliquer les tooltips après modification
    this.addTooltipsToEvents();
  }

  handleEvent(action: string, event: CalendarEvent): void {
    this.modalData = { event, action };
    this.modal.open(this.modalContent, { size: 'lg' });
  }

  addEvent(): void {
    const newEvent = {
      title: 'Nouvel événement',
      start: startOfDay(new Date()),
      end: endOfDay(new Date()),
      color: colors.red,
      draggable: true,
      resizable: {
        beforeStart: true,
        afterEnd: true,
      },
      meta: {
        tooltip: 'Nouvel événement créé',
        colorType: 'red'
      },
    };
    
    this.events = [...this.events, newEvent];
    this.refresh.next();
    
    // Réappliquer les tooltips après ajout
    setTimeout(() => this.addTooltipsToEvents(), 100);
  }

  deleteEvent(eventToDelete: CalendarEvent) {
    this.events = this.events.filter((event) => event !== eventToDelete);
    this.refresh.next();
  }

  setView(view: CalendarView) {
    this.view = view;
    // Réappliquer les tooltips après changement de vue
    setTimeout(() => this.addTooltipsToEvents(), 100);
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }

  // Méthode appelée quand un événement est modifié dans le tableau
  onEventTitleChange(event: CalendarEvent) {
    this.refresh.next();
    setTimeout(() => this.addTooltipsToEvents(), 100);
  }

  // Méthode pour personnaliser le tooltip d'un événement
  updateEventTooltip(event: CalendarEvent, newTooltip: string) {
    if (!event.meta) {
      event.meta = {};
    }
    event.meta.tooltip = newTooltip;
    this.refresh.next();
    setTimeout(() => this.addTooltipsToEvents(), 100);
  }
}