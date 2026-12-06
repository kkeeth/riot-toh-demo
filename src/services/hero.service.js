import observable from '@riotjs/observable';
import messageService from '@services/message.service';

const heroesUrl = 'http://localhost:3000/heroes';

/**
 * fetch のラッパー．HTTP エラーも例外として扱う
 */
const request = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  return response.json();
};

const heroService = {
  /** サーバーからヒーローを取得する */
  async getHeroes() {
    try {
      const heroes = await request(heroesUrl);
      this.log('fetched heroes');
      this.trigger('heroesUpdated', heroes);
    } catch (error) {
      this.handleError('getHeroes', error);
      this.trigger('heroesUpdated', []);
    }
  },

  /** IDによりヒーローを取得する．見つからなかった場合は404を返却する． */
  async getHero(id) {
    try {
      const hero = await request(`${heroesUrl}/${id}`);
      this.log(`fetched hero id=${id}`);
      this.trigger('getHero', hero);
    } catch (error) {
      this.handleError(`getHero id=${id}`, error);
    }
  },

  /** 検索語を含む名前のヒーローを取得する */
  async searchHeroes(term, signal) {
    if (!term.trim()) {
      // 検索語がない場合，空のヒーロー配列を返す
      this.trigger('heroesSearched', []);
      return;
    }
    try {
      const heroes = await request(
        `${heroesUrl}?name_like=${encodeURIComponent(RegExp.escape(term))}`,
        { signal },
      );
      heroes.length
        ? this.log(`found heroes matching "${term}"`)
        : this.log(`no heroes matching "${term}"`);
      this.trigger('heroesSearched', heroes);
    } catch (error) {
      // 新しい検索によって中断されたリクエストはエラーとして扱わない
      if (error.name === 'AbortError') return;
      this.handleError('searchHeroes', error);
      this.trigger('heroesSearched', []);
    }
  },

  /** POST: サーバーに新しいヒーローを登録する */
  async addHero(hero) {
    try {
      const newHero = await request(heroesUrl, {
        method: 'POST',
        body: JSON.stringify(hero),
      });
      this.log(`added hero w/ id=${newHero.id}`);
      return newHero;
    } catch (error) {
      this.handleError('addHero', error);
    }
  },

  /** PUT: サーバー上でヒーローを更新する */
  async updateHero(hero) {
    try {
      await request(`${heroesUrl}/${hero.id}`, {
        method: 'PUT',
        body: JSON.stringify(hero),
      });
      this.log(`updated hero id=${hero.id}`);
    } catch (error) {
      this.handleError('updateHero', error);
    }
  },

  /** DELETE: サーバーからヒーローを削除する */
  async deleteHero(id) {
    try {
      await request(`${heroesUrl}/${id}`, { method: 'DELETE' });
      this.log(`deleted hero id=${id}`);
    } catch (error) {
      this.handleError('deleteHero', error);
    }
  },

  /** 失敗した処理をメッセージに残し，コンソールにも出力する */
  handleError(operation, error) {
    console.error(error);
    this.log(`${operation} failed: ${error.message}`);
  },

  /** MessageServiceを使って HeroService のメッセージを記録する */
  log(message) {
    messageService.add(`HeroService: ${message}`);
  },
};

observable(heroService);

export default heroService;
