class BaseService {
  protected readonly baseUri: string;

  constructor(uri: string) {
    this.baseUri = uri;
  }  
}

export default BaseService;
