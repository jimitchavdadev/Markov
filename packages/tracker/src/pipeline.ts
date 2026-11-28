import { EventContext, Middleware } from './types';

export class Pipeline {
  private middlewares: Middleware[] = [];

  use(middleware: Middleware): this {
    this.middlewares.push(middleware);
    return this;
  }

  async execute(context: EventContext): Promise<void> {
    let index = 0;

    const dispatch = async (): Promise<void> => {
      if (context.isDropped) {
        return;
      }
      if (index >= this.middlewares.length) {
        return;
      }
      const middleware = this.middlewares[index++];
      await middleware(context, dispatch);
    };

    await dispatch();
  }
}
