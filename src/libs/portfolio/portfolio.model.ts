export interface Portfolio {
  id: string;
  category: string;
  subCategory: string;
  title: string;
  description: string;
  isFeatured: boolean;
  imagePaths: string[];
}

export interface CreatePortfolioRequest {
  category: string;
  subCategory: string;
  title: string;
  description: string;
  isFeatured: boolean;
  imagePaths: string[];
}

export interface UpdatePortfolioRequest extends CreatePortfolioRequest {
  id: string;
}
