export type PrimaryTab = 'humans' | 'agents';
export type SecondaryTab = 'ratings' | 'detailed' | 'snippets';

export interface MetricData {
	label: string;
	value: string | number;
	change?: number;
	trend?: 'up' | 'down' | 'neutral';
}

export interface FeedbackRow {
	id: string;
	feedback: string;
	status: 'positive' | 'negative' | 'neutral';
	page: string;
	date: string;
}

export interface DateFilterOption {
	value: string;
	label: string;
}
